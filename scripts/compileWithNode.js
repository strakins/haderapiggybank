const solc = require('solc');
const fs = require('fs');
const path = require('path');

// Read the Solidity source code
const contractPath = path.join(__dirname, '../contracts/PiggyBank.sol');
const sourceCode = fs.readFileSync(contractPath, 'utf8');

// Solidity compiler input
const input = {
  language: 'Solidity',
  sources: {
    'PiggyBank.sol': {
      content: sourceCode
    }
  },
  settings: {
    outputSelection: {
      '*': {
        '*': ['*']
      }
    }
  }
};

console.log('🔨 Compiling PiggyBank.sol...');

try {
  // Compile the contract
  const output = JSON.parse(solc.compile(JSON.stringify(input)));
  
  // Check for compilation errors
  if (output.errors) {
    output.errors.forEach(error => {
      if (error.severity === 'error') {
        console.error('❌ Compilation error:', error.formattedMessage);
      }
    });
  }

  // Get the compiled contract
  const contract = output.contracts['PiggyBank.sol']['PiggyBank'];
  
  if (!contract) {
    console.error('❌ Contract not found in compilation output');
    return;
  }

  // Create build directory if it doesn't exist
  const buildDir = path.join(__dirname, '../build');
  if (!fs.existsSync(buildDir)) {
    fs.mkdirSync(buildDir, { recursive: true });
  }

  // Save bytecode
  fs.writeFileSync(
    path.join(buildDir, 'PiggyBank.bin'),
    contract.evm.bytecode.object
  );

  // Save ABI
  fs.writeFileSync(
    path.join(buildDir, 'PiggyBank.abi'),
    JSON.stringify(contract.abi, null, 2)
  );

  console.log('✅ Contract compiled successfully!');
  console.log('📁 Files created:');
  console.log('   - build/PiggyBank.bin (bytecode)');
  console.log('   - build/PiggyBank.abi (ABI)');
  
} catch (error) {
  console.error('❌ Compilation failed:', error.message);
}