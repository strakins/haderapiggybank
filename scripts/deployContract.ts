import {
  Client,
  AccountId,
  PrivateKey,
  ContractCreateTransaction,
  ContractFunctionParameters,
  Hbar,
  FileCreateTransaction,
  FileAppendTransaction,
} from '@hashgraph/sdk';
import * as fs from 'fs';
import * as path from 'path';

// Your Hedera testnet account credentials 
const DEPLOYER_ACCOUNT_ID = process.env.VITE_DEPLOYER_ACCOUNT_ID || '0.0.7116372';
const DEPLOYER_PRIVATE_KEY = process.env.VITE_DEPLOYER_PRIVATE_KEY || 'd154b5e21db4e022d5b6f05afeef0d88238b7b46a4a8cc895b9813c8a7d42704';

async function deployContract() {
  try {
    // Create client for testnet
    const client = Client.forTestnet();
    client.setOperator(
      AccountId.fromString(DEPLOYER_ACCOUNT_ID),
      PrivateKey.fromString(DEPLOYER_PRIVATE_KEY)
    );

    console.log('🚀 Starting contract deployment...');
    console.log('Deployer Account:', DEPLOYER_ACCOUNT_ID);

    // Read the contract bytecode
    const contractPath = path.join(__dirname, 'PiggyBank.bin');
    if (!fs.existsSync(contractPath)) {
      throw new Error(`Contract bytecode file not found at: ${contractPath}`);
    }

    const contractBytecode = fs.readFileSync(contractPath);
    console.log('📄 Contract bytecode loaded:', contractBytecode.length, 'bytes');

    // Step 1: Create a file on Hedera for the bytecode
    console.log('📤 Creating file on Hedera...');
    const fileCreateTx = new FileCreateTransaction()
      .setKeys([client.operatorPublicKey!])
      .setContents(contractBytecode)
      .setMaxTransactionFee(new Hbar(2));

    const fileCreateSubmit = await fileCreateTx.execute(client);
    const fileCreateRx = await fileCreateSubmit.getReceipt(client);
    const bytecodeFileId = fileCreateRx.fileId;

    if (!bytecodeFileId) {
      throw new Error('File creation failed - no file ID returned');
    }

    console.log('✅ Bytecode file created:', bytecodeFileId.toString());

    // Step 2: Deploy the contract
    console.log('🛠️ Deploying contract...');
    const contractCreateTx = new ContractCreateTransaction()
      .setBytecodeFileId(bytecodeFileId)
      .setGas(1000000) // Increased gas for reliability
      .setConstructorParameters(new ContractFunctionParameters())
      .setAdminKey(client.operatorPublicKey!)
      .setMaxTransactionFee(new Hbar(10));

    const contractCreateSubmit = await contractCreateTx.execute(client);
    const contractCreateRx = await contractCreateSubmit.getReceipt(client);
    const contractId = contractCreateRx.contractId;

    if (!contractId) {
      throw new Error('Contract creation failed - no contract ID returned');
    }

    console.log('🎉 Contract deployed successfully!');
    console.log('📝 Contract ID:', contractId.toString());
    console.log('📍 Transaction ID:', contractCreateSubmit.transactionId.toString());

    // Verify the contract is callable
    console.log('🔍 Verifying contract deployment...');
    
    // You can add a simple query here to verify the contract works
    // This would require the contract to have a simple view function

    return {
      success: true,
      contractId: contractId.toString(),
      transactionId: contractCreateSubmit.transactionId.toString(),
      fileId: bytecodeFileId.toString()
    };

  } catch (error) {
    console.error('❌ Deployment failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Run deployment if this file is executed directly
if (require.main === module) {
  deployContract().then(result => {
    if (result.success) {
      console.log('\n✨ Deployment completed successfully!');
      console.log('📋 Next steps:');
      console.log('1. Update your .env file with the new contract ID:');
      console.log(`   VITE_CONTRACT_ID=${result.contractId}`);
      console.log('2. Restart your development server');
      console.log('3. Test the contract functionality');
      process.exit(0);
    } else {
      console.error('\n💥 Deployment failed:', result.error);
      process.exit(1);
    }
  });
}

export { deployContract };