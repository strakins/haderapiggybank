import {
  Client,
  AccountId,
  ContractExecuteTransaction,
  ContractCallQuery,
  ContractFunctionParameters,
  Hbar,
  TransactionId,
} from '@hashgraph/sdk';
import { DAppConnector } from '@hashgraph/hedera-wallet-connect';
import { PiggyBankAccount, StakeInfo } from '../types';

export class ModernHederaService {
  private client: Client;
  private contractId: string | null = null;
  private dAppConnector: DAppConnector | null = null;

  constructor(network: 'testnet' | 'mainnet' = 'testnet') {
    if (network === 'testnet') {
      this.client = Client.forTestnet();
    } else {
      this.client = Client.forMainnet();
    }
  }

  public setDAppConnector(connector: DAppConnector) {
    this.dAppConnector = connector;
  }

  public setContractId(contractId: string) {
    this.contractId = contractId;
  }

  // FIXED: Improved deposit with better error handling
  public async deposit(amount: number, accountId: string): Promise<any> {
    if (!this.contractId || !this.dAppConnector) {
      throw new Error('Contract not deployed or wallet not connected');
    }

    try {
      const hedEraAccountId = AccountId.fromString(accountId);
      const signer = this.dAppConnector.getSigner(hedEraAccountId);
      
      console.log('Starting deposit:', { 
        amount, 
        accountId, 
        contractId: this.contractId,
        tinybars: amount 
      });
      
      const transaction = new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(500000) // Increased gas
        .setFunction('deposit')
        .setPayableAmount(Hbar.fromTinybars(amount))
        .setTransactionId(TransactionId.generate(hedEraAccountId));

      console.log('Executing deposit transaction...');
      const response = await transaction.executeWithSigner(signer);
      console.log('Transaction executed, getting receipt...');
      
      const receipt = await response.getReceiptWithSigner(signer);
      console.log('Deposit receipt status:', receipt.status.toString());
      
      return { response: response.toJSON(), receipt };
    } catch (error) {
      console.error('Deposit transaction error:', error);
      throw new Error(`Deposit failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // FIXED: Stake function with proper parameter handling
  public async stake(amount: number, withdrawalDate: Date, accountId: string): Promise<any> {
    if (!this.contractId || !this.dAppConnector) {
      throw new Error('Contract not deployed or wallet not connected');
    }

    try {
      const hedEraAccountId = AccountId.fromString(accountId);
      const signer = this.dAppConnector.getSigner(hedEraAccountId);
      const withdrawalTimestamp = Math.floor(withdrawalDate.getTime() / 1000);
      
      console.log('Staking:', {
        amount,
        withdrawalTimestamp,
        withdrawalDate: withdrawalDate.toISOString()
      });
      
      const transaction = new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(500000)
        .setFunction(
          'stake',
          new ContractFunctionParameters()
            .addUint256(amount) // Already in tinybars
            .addUint256(withdrawalTimestamp)
        )
        .setTransactionId(TransactionId.generate(hedEraAccountId));

      const response = await transaction.executeWithSigner(signer);
      const receipt = await response.getReceiptWithSigner(signer);
      
      console.log('Stake receipt status:', receipt.status.toString());
      return { response: response.toJSON(), receipt };
    } catch (error) {
      console.error('Stake transaction error:', error);
      throw new Error(`Stake failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // FIXED: Improved account query with proper address conversion
  public async getAccount(accountId: string): Promise<PiggyBankAccount | null> {
    if (!this.contractId) {
      console.warn('Contract ID not set');
      return null;
    }

    try {
      // Convert Hedera account ID to Solidity address
      const parsedAccountId = AccountId.fromString(accountId);
      const solidityAddress = parsedAccountId.toSolidityAddress();
      
      console.log('Querying account:', { 
        accountId, 
        solidityAddress, 
        contractId: this.contractId 
      });
      
      const query = new ContractCallQuery()
        .setContractId(this.contractId)
        .setGas(200000)
        .setFunction(
          'getAccount',
          new ContractFunctionParameters().addAddress(solidityAddress)
        );

      console.log('Executing query...');
      const queryResult = await query.execute(this.client);
      console.log('Query result received');
      
      // FIXED: Proper struct parsing with correct field order
      const balance = queryResult.getUint256(0);
      const stakedBalance = queryResult.getUint256(1);
      const withdrawalDate = queryResult.getUint256(2);
      const lastDepositDate = queryResult.getUint256(3);
      const totalDeposits = queryResult.getUint256(4);
      const totalWithdrawals = queryResult.getUint256(5);
      const penaltiesPaid = queryResult.getUint256(6);
      const exists = queryResult.getBool(7);

      console.log('Parsed account data:', { 
        balance: balance.toString(), 
        stakedBalance: stakedBalance.toString(),
        exists,
        totalDeposits: totalDeposits.toString()
      });

      if (!exists) {
        console.log('Account does not exist on contract');
        return null;
      }

      const accountData: PiggyBankAccount = {
        accountId,
        balance: Number(balance),
        stakedBalance: Number(stakedBalance),
        withdrawalDate: withdrawalDate.toNumber() > 0 ? new Date(withdrawalDate.toNumber() * 1000) : null,
        lastDepositDate: new Date(lastDepositDate.toNumber() * 1000),
        totalDeposits: Number(totalDeposits),
        totalWithdrawals: Number(totalWithdrawals),
        penaltiesPaid: Number(penaltiesPaid)
      };

      console.log('Successfully created account object:', accountData);
      return accountData;
    } catch (error) {
      console.error('Error getting account from contract:', error);
      // Don't throw, return null to indicate no account found
      return null;
    }
  }

  // FIXED: Improved error handling for other functions
  public async withdraw(amount: number, accountId: string): Promise<any> {
    if (!this.contractId || !this.dAppConnector) {
      throw new Error('Contract not deployed or wallet not connected');
    }

    try {
      const hedEraAccountId = AccountId.fromString(accountId);
      const signer = this.dAppConnector.getSigner(hedEraAccountId);
      
      const transaction = new ContractExecuteTransaction()
        .setContractId(this.contractId)
        .setGas(500000)
        .setFunction(
          'withdraw',
          new ContractFunctionParameters().addUint256(amount)
        )
        .setTransactionId(TransactionId.generate(hedEraAccountId));

      const response = await transaction.executeWithSigner(signer);
      const receipt = await response.getReceiptWithSigner(signer);
      
      console.log('Withdraw receipt status:', receipt.status.toString());
      return { response: response.toJSON(), receipt };
    } catch (error) {
      console.error('Withdraw transaction error:', error);
      throw new Error(`Withdraw failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // Add a method to check if contract is deployed
  public async isContractDeployed(): Promise<boolean> {
    if (!this.contractId) return false;
    
    try {
      const query = new ContractCallQuery()
        .setContractId(this.contractId)
        .setGas(100000)
        .setFunction('getContractBalance');

      await query.execute(this.client);
      return true;
    } catch (error) {
      console.error('Contract deployment check failed:', error);
      return false;
    }
  }
}