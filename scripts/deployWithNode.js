// require('dotenv').config();
// const { 
//     Client, 
//     ContractCreateTransaction, 
//     ContractFunctionParameters, 
//     Hbar, 
//     PrivateKey, 
//     AccountId,
//     FileCreateTransaction,
//     TransactionId
// } = require("@hashgraph/sdk");
// const fs = require('fs');
// const path = require('path');

// async function deployContract() {
//     const accountId = process.env.VITE_DEPLOYER_ACCOUNT_ID || '0.0.7116372-rkzyi';
//     const privateKey = process.env.VITE_DEPLOYER_PRIVATE_KEY || 'd154b5e21db4e022d5b6f05afeef0d88238b7b46a4a8cc895b9813c8a7d42704';

//     if (!accountId || !privateKey) {
//         console.error("❌ Missing account credentials in .env file");
//         return;
//     }

//     console.log("🚀 Starting contract deployment...");
//     console.log("📝 Account:", accountId);

//     try {
//         // Create client with more timeout and retry options
//         const client = Client.forTestnet();
        
//         // Increase timeout for large transactions
//         client.setMaxAttempts(10);
//         client.setMaxBackoff(8000);
        
//         // Set up operator
//         let operatorPrivateKey;
//         try {
//             operatorPrivateKey = PrivateKey.fromStringED25519(privateKey);
//             console.log("🔑 Using ED25519 key format");
//         } catch (e) {
//             try {
//                 operatorPrivateKey = PrivateKey.fromStringECDSA(privateKey);
//                 console.log("🔑 Using ECDSA key format");
//             } catch (e2) {
//                 operatorPrivateKey = PrivateKey.fromString(privateKey);
//                 console.log("🔑 Using generic key format");
//             }
//         }
        
//         client.setOperator(AccountId.fromString(accountId), operatorPrivateKey);

//         // Read and validate bytecode
//         const bytecodePath = path.join(__dirname, '../build/PiggyBank.bin');
//         if (!fs.existsSync(bytecodePath)) {
//             console.error("❌ Bytecode file not found. Run: npm run compile");
//             return;
//         }

//         let bytecode = fs.readFileSync(bytecodePath, 'utf8').trim();
//         console.log("📦 Bytecode loaded:", bytecode.length, "characters");

//         // Ensure bytecode has 0x prefix
//         if (!bytecode.startsWith('0x')) {
//             console.log("➕ Adding 0x prefix to bytecode...");
//             bytecode = '0x' + bytecode;
//         }

//         console.log("📦 Bytecode starts with:", bytecode.substring(0, 20) + "...");

//         if (bytecode.length < 100) {
//             console.error("❌ Bytecode too short. Please recompile.");
//             return;
//         }

//         // Step 1: Create file for bytecode
//         console.log("📤 Step 1: Creating file on Hedera for bytecode...");
//         const fileCreateTx = new FileCreateTransaction()
//             .setKeys([operatorPrivateKey.publicKey])
//             .setContents(bytecode)
//             .setMaxTransactionFee(new Hbar(5))
//             .setTransactionMemo("PiggyBank contract bytecode");

//         console.log("⏳ Executing file creation transaction...");
//         const fileCreateResponse = await fileCreateTx.execute(client);
//         console.log("📄 File creation transaction submitted:", fileCreateResponse.transactionId.toString());

//         const fileCreateReceipt = await fileCreateResponse.getReceipt(client);
//         const bytecodeFileId = fileCreateReceipt.fileId;

//         if (!bytecodeFileId) {
//             throw new Error('File creation failed - no file ID in receipt');
//         }

//         console.log("✅ Bytecode file created:", bytecodeFileId.toString());
//         console.log("📊 File creation status:", fileCreateReceipt.status.toString());

//         // Wait a moment for network propagation
//         console.log("⏳ Waiting for network propagation...");
//         await new Promise(resolve => setTimeout(resolve, 2000));

//         // Step 2: Deploy contract from file
//         console.log("🛠️ Step 2: Deploying contract from bytecode file...");
//         const contractCreateTx = new ContractCreateTransaction()
//             .setBytecodeFileId(bytecodeFileId)
//             .setGas(3000000) // Increased gas limit
//             .setConstructorParameters(new ContractFunctionParameters())
//             .setAdminKey(operatorPrivateKey.publicKey)
//             .setMaxTransactionFee(new Hbar(20)) // Increased fee
//             .setTransactionMemo("Deploy PiggyBank contract");

//         console.log("⏳ Executing contract creation transaction...");
//         const contractCreateResponse = await contractCreateTx.execute(client);
//         console.log("📄 Contract creation transaction submitted:", contractCreateResponse.transactionId.toString());

//         const contractCreateReceipt = await contractCreateResponse.getReceipt(client);
//         const contractId = contractCreateReceipt.contractId;

//         if (!contractId) {
//             console.error("📊 Contract creation status:", contractCreateReceipt.status.toString());
//             throw new Error('Contract creation failed - no contract ID in receipt');
//         }

//         console.log("🎉 Contract deployed successfully!");
//         console.log("📝 Contract ID:", contractId.toString());
//         console.log("📊 Deployment status:", contractCreateReceipt.status.toString());

//         // Update .env file
//         const envPath = path.join(__dirname, '../.env');
//         let envContent = '';
        
//         if (fs.existsSync(envPath)) {
//             envContent = fs.readFileSync(envPath, 'utf8');
//             envContent = envContent.replace(/VITE_CONTRACT_ID=.*\n/g, '');
//         } else {
//             envContent = `VITE_DEPLOYER_ACCOUNT_ID=${accountId}\nVITE_DEPLOYER_PRIVATE_KEY=${privateKey}\n`;
//         }
        
//         envContent += `VITE_CONTRACT_ID=${contractId.toString()}\n`;
//         fs.writeFileSync(envPath, envContent);
        
//         console.log("📄 Updated .env file with contract ID");
//         console.log("\n✨ Deployment completed successfully!");
//         console.log("📋 Next steps:");
//         console.log("1. Restart dev server: npm run dev");
//         console.log("2. Test deposit functionality");
//         console.log("3. View contract: https://hashscan.io/testnet/contract/" + contractId.toString());

//         return { 
//             success: true, 
//             contractId: contractId.toString(),
//             transactionId: contractCreateResponse.transactionId.toString()
//         };

//     } catch (error) {
//         console.error("❌ Deployment failed:", error.message);
        
//         // More specific error handling
//         if (error.message.includes("INSUFFICIENT_PAYER_BALANCE")) {
//             console.log("💡 Your account needs more HBAR. Get test HBAR from:");
//             console.log("   https://portal.hedera.com");
//             console.log("   Account:", accountId);
//         } else if (error.message.includes("INSUFFICIENT_TX_FEE")) {
//             console.log("💡 Transaction fee too low. The script should handle this automatically.");
//         } else if (error.message.includes("BUSY")) {
//             console.log("💡 Network is busy. Please try again in a moment.");
//         } else if (error.message.includes("UNKNOWN")) {
//             console.log("💡 Unknown error. This could be:");
//             console.log("   - Network connectivity issue");
//             console.log("   - Account permission issue");
//             console.log("   - Try again in a few minutes");
//         } else if (error.message.includes("TIMEOUT")) {
//             console.log("💡 Transaction timeout. Network might be slow.");
//         }
        
//         console.log("🔧 Try running: node scripts/checkAccount.js");
        
//         return { success: false, error: error.message };
//     }
// }

// if (require.main === module) {
//     deployContract().then(result => {
//         if (result && result.success) {
//             console.log("\n✅ Contract deployed successfully!");
//             process.exit(0);
//         } else {
//             console.log("\n💥 Deployment failed. See errors above.");
//             process.exit(1);
//         }
//     }).catch(error => {
//         console.error("💥 Unexpected error:", error);
//         process.exit(1);
//     });
// }

// module.exports = { deployContract };

require('dotenv').config();
const { 
    Client, 
    ContractCreateFlow, 
    ContractFunctionParameters, 
    Hbar, 
    PrivateKey, 
    AccountId
} = require("@hashgraph/sdk");
const fs = require('fs');
const path = require('path');

async function simpleDeploy() {
    const accountId = process.env.VITE_DEPLOYER_ACCOUNT_ID || '0.0.6759346';
    const privateKey = process.env.VITE_DEPLOYER_PRIVATE_KEY || '0x4ac89a97c6c47409038e4732ea0537880bc113cbcefd758d8bb50b38acdb6171';

    console.log("🚀 Simple Contract Deployment");
    console.log("📝 Account:", accountId);

    if (!accountId || !privateKey) {
        console.error("❌ Missing credentials in .env file");
        return;
    }

    try {
        // Create client with simpler setup
        const client = Client.forTestnet();
        
        let operatorPrivateKey;
        try {
            operatorPrivateKey = PrivateKey.fromStringECDSA(privateKey);
        } catch (e) {
            operatorPrivateKey = PrivateKey.fromStringECDSA(privateKey);
        }
        
        client.setOperator(AccountId.fromString(accountId), operatorPrivateKey);

        // Read bytecode
        const bytecodePath = path.join(__dirname, '../build/PiggyBank.bin');
        let bytecode = fs.readFileSync(bytecodePath, 'utf8').trim();
        
        if (!bytecode.startsWith('0x')) {
            bytecode = '0x' + bytecode;
        }

        console.log("📦 Bytecode ready, length:", bytecode.length);
        console.log("🛠️ Deploying contract (this may take 30-60 seconds)...");

        // Use ContractCreateFlow which handles file creation automatically
        const contractTx = new ContractCreateFlow()
            .setBytecode(bytecode)
            .setConstructorParameters(new ContractFunctionParameters())
            .setGas(10000000)
            .setMaxChunks(15);

        const contractResponse = await contractTx.execute(client);
        const contractReceipt = await contractResponse.getReceipt(client);
        const contractId = contractReceipt.contractId;

        console.log("🎉 Contract deployed successfully!");
        console.log("📝 Contract ID:", contractId.toString());

        // Update .env
        const envPath = path.join(__dirname, '../.env');
        let envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
        envContent = envContent.replace(/VITE_CONTRACT_ID=.*\n/g, '');
        envContent += `VITE_CONTRACT_ID=${contractId.toString()}\n`;
        fs.writeFileSync(envPath, envContent);

        console.log("✅ .env file updated");
        console.log("🔗 View contract: https://hashscan.io/testnet/contract/" + contractId.toString());

    } catch (error) {
        console.error("❌ Deployment failed:", error.message);
        
        if (error.message.includes("INSUFFICIENT_PAYER_BALANCE")) {
            console.log("💡 Get test HBAR from: https://portal.hedera.com");
        } else if (error.message.includes("UNKNOWN")) {
            console.log("💡 Network issue. Try:");
            console.log("   1. Wait 5 minutes and try again");
            console.log("   2. Check if Hedera Testnet is operational");
            console.log("   3. Try manual deployment via portal.hedera.com");
        }
    }
}

simpleDeploy();