require('dotenv').config();
const { Client, AccountId, PrivateKey, AccountBalanceQuery } = require("@hashgraph/sdk");

async function checkAccount() {
    const accountId = process.env.VITE_DEPLOYER_ACCOUNT_ID || '0.0.7116372';
    const privateKey = process.env.VITE_DEPLOYER_PRIVATE_KEY || 'd154b5e21db4e022d5b6f05afeef0d88238b7b46a4a8cc895b9813c8a7d42704';

    if (!accountId || !privateKey) {
        console.error("❌ Missing credentials in .env file");
        return;
    }

    console.log("🔍 Checking account information...");
    console.log("📝 Account ID:", accountId);

    try {
        const client = Client.forTestnet();
        
        // Set up operator with proper key handling
        let operatorPrivateKey;
        try {
            operatorPrivateKey = PrivateKey.fromStringED25519(privateKey);
            console.log("🔑 Using ED25519 key format");
        } catch (e) {
            operatorPrivateKey = PrivateKey.fromStringECDSA(privateKey);
            console.log("🔑 Using ECDSA key format");
        }
        
        client.setOperator(AccountId.fromString(accountId), operatorPrivateKey);

        // Check account balance
        console.log("💰 Checking account balance...");
        const balance = await new AccountBalanceQuery()
            .setAccountId(accountId)
            .execute(client);

        console.log("✅ Account balance:", balance.hbars.toString(), "HBAR");
        console.log("✅ Account is valid and accessible");

        return { success: true, balance: balance.hbars.toString() };

    } catch (error) {
        console.error("❌ Account check failed:", error.message);
        
        if (error.message.includes("INVALID_ACCOUNT_ID")) {
            console.log("💡 Check your VITE_DEPLOYER_ACCOUNT_ID in .env file");
        } else if (error.message.includes("Invalid private key")) {
            console.log("💡 Check your VITE_DEPLOYER_PRIVATE_KEY in .env file");
        } else if (error.message.includes("UNAUTHORIZED")) {
            console.log("💡 The private key doesn't match the account");
        }
        
        return { success: false, error: error.message };
    }
}

checkAccount().then(result => {
    if (result && result.success) {
        console.log("\n✅ Account is ready for deployment!");
        process.exit(0);
    } else {
        console.log("\n💥 Account check failed. Please fix the issues above.");
        process.exit(1);
    }
});