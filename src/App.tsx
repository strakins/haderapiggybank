import { useState, useEffect, useCallback } from 'react'
import { toast } from 'react-hot-toast'
import { ClientProviders, useDAppConnector } from './components/ClientProviders'
import { WalletButton } from './components/WalletButton'
import Dashboard from './components/Dashboard'
import { ModernHederaService } from './services/ModernHederaService';
import { PiggyBankAccount } from './types';

function HomePage() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="app app-home">
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <header className="header home-header">
        <div className="container">
          <div className="nav">
            <h1 className="logo">🐷 PiggyBank</h1>
            <div className="nav-actions">
              <WalletButton />
            </div>
          </div>
        </div>
      </header>

      <main className="main home-main">
        <section className="hero-section" id="home">
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="hero-badge animate-in">Hedera-native savings</span>
              <h2 className="hero-title animate-in animate-delay-1">
                Grow your HBAR with automated staking
              </h2>
              <p className="hero-subtitle animate-in animate-delay-2">
                Manage deposits, schedule stakes, and unlock rewards without surrendering custody.
                PiggyBank gives you a transparent Hedera dashboard with powerful treasury tooling
                built for individuals and teams.
              </p>
              <div className="hero-actions animate-in animate-delay-3">
                <WalletButton />
                <a className="hero-link btn-add" href="#learn-more">
                  Explore the platform
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat-card animate-in animate-delay-3">
                  <span className="stat-value">0.05%</span>
                  <span className="stat-label">Early exit cost</span>
                </div>
                <div className="stat-card animate-in animate-delay-4">
                  <span className="stat-value">24/7</span>
                  <span className="stat-label">On-chain availability</span>
                </div>
                <div className="stat-card animate-in animate-delay-5">
                  <span className="stat-value">100%</span>
                  <span className="stat-label">Self-custodied funds</span>
                </div>
              </div>
            </div>

            <div className="hero-visual animate-in animate-delay-4">
              <div className="floating-card floating-card-primary">
                <h4>Live savings insights</h4>
                <p>
                  Track deposits, scheduled stakes, and projected rewards backed by Hedera smart
                  contracts.
                </p>
              </div>
              <div className="floating-card floating-card-secondary">
                <h4>Smart withdrawal windows</h4>
                <p>
                  Set future unlock dates and get notified when it is time to restake or withdraw.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-section" id="learn-more">
          <div className="container">
            <div className="section-heading animate-in animate-delay-1">
              <span className="section-eyebrow">Why PiggyBank</span>
              <h3 className="section-title">Modern treasury tools for everyday savers</h3>
              <p className="section-subtitle">
                When you combine Hedera&apos;s consistency with transparent staking automation,
                you get a savings experience that feels instant, predictable, and endlessly
                scalable.
              </p>
            </div>

            <div className="feature-grid">
              <article className="feature-card animate-in animate-delay-1">
                <span className="feature-icon">🛡️</span>
                <h4>Self-custodial security</h4>
                <p>
                  Only you control deposits and stakes. PiggyBank connects directly to your Hedera
                  wallet—no shared custody, no middlemen.
                </p>
              </article>
              <article className="feature-card animate-in animate-delay-2">
                <span className="feature-icon">⚙️</span>
                <h4>Automated staking flows</h4>
                <p>
                  Schedule deposits, stake instantly, and redeploy matured positions with guided
                  workflows that keep capital productive.
                </p>
              </article>
              <article className="feature-card animate-in animate-delay-3">
                <span className="feature-icon">📊</span>
                <h4>Transparent analytics</h4>
                <p>
                  Monitor balances, staking history, and penalties in one place with real-time data
                  pulled from the Hedera network.
                </p>
              </article>
              <article className="feature-card animate-in animate-delay-4">
                <span className="feature-icon">🤝</span>
                <h4>Collaborative tooling</h4>
                <p>
                  Share your progress with teammates and keep everyone in sync with auditable
                  on-chain transaction records.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="panels-section">
          <div className="container panels-grid">
            <div className="panel-card animate-in">
              <h3>How it works</h3>
              <ul className="step-list">
                <li>
                  <span className="step-index">1</span>
                  <div>
                    <h4>Connect your wallet</h4>
                    <p>Use HashPack, Blade, or any WalletConnect-ready Hedera wallet.</p>
                  </div>
                </li>
                <li>
                  <span className="step-index">2</span>
                  <div>
                    <h4>Deposit and stake</h4>
                    <p>
                      Add HBAR to your piggybank, define withdrawal windows, and deploy stakes in a
                      few clicks.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="step-index">3</span>
                  <div>
                    <h4>Track and optimize</h4>
                    <p>
                      Monitor balances, penalties, and performance with the dashboard&apos;s
                      real-time analytics.
                    </p>
                  </div>
                </li>
              </ul> 
            </div>

            <div className="panel-card panel-card-highlight animate-in animate-delay-1">
              <h3>Why Hedera + PiggyBank?</h3>
              <p>
                Hedera&apos;s consensus guarantees blazing-fast finality and predictable fees while
                PiggyBank layers on an intuitive experience for decentralized saving.
              </p>
              <div className="panel-list">
                <div>
                  <h4>Predictable fees</h4>
                  <p>Fractions of a cent per transaction keep your savings compounding.</p>
                </div>
                <div>
                  <h4>Green & sustainable</h4>
                  <p>Lowest energy profile of any major network, verified by third parties.</p>
                </div>
                <div>
                  <h4>Battle-tested contracts</h4>
                  <p>Audited smart contracts built specifically for Hedera&apos;s staking model.</p>
                </div>
              </div>
            </div>

            <div className="panel-card animate-in animate-delay-2">
              <h3>Built for momentum</h3>
              <ul className="benefits-list">
                <li>Instant balance refresh with multiple snapshots after each transaction.</li>
                <li>Penalty simulator helps you plan early exits before committing.</li>
                <li>Custom withdrawal scheduling keeps future goals on track.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-card animate-in">
              <h3>Ready to build your decentralized savings plan?</h3>
              <p>
                Connect a wallet to create your Hedera piggybank, deposit HBAR, and start staking in
                minutes.
              </p>
              <div className="hero-actions">
                <WalletButton />
                <span className="cta-caption">No custodians. You stay in control of every move.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© {currentYear} PiggyBank on Hedera. Secure savings for builders.</p>
        </div>
      </footer>
    </div>
  )
}

function AppContent() {
  const { dAppConnector, userAccountId } = useDAppConnector() ?? {}
  const [account, setAccount] = useState<PiggyBankAccount | null>(null)
  const [hederaService, setHederaService] = useState<ModernHederaService | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isRequestingTokens, setIsRequestingTokens] = useState(false)
  const [contractStatus, setContractStatus] = useState<'checking' | 'deployed' | 'not-deployed'>('checking')

  const initializeHedera = useCallback(() => {
    if (dAppConnector) {
      const hedera = new ModernHederaService('testnet')
      hedera.setDAppConnector(dAppConnector)
      
      const contractId = import.meta.env.VITE_CONTRACT_ID || '0.0.7124176'
      if (contractId) {
        hedera.setContractId(contractId)
        // Check if contract is deployed
        checkContractDeployment(hedera)
      } else {
        console.warn('VITE_CONTRACT_ID environment variable not set')
        setContractStatus('not-deployed')
      }
      
      setHederaService(hedera)
    }
  }, [dAppConnector])

  const checkContractDeployment = async (hedera: ModernHederaService) => {
    try {
      const isDeployed = await hedera.isContractDeployed()
      setContractStatus(isDeployed ? 'deployed' : 'not-deployed')
      if (!isDeployed) {
        console.error('Contract is not deployed at the specified address')
      }
    } catch (error) {
      console.error('Error checking contract deployment:', error)
      setContractStatus('not-deployed')
    }
  }

  // FIXED: Improved refresh function with success tracking
  const refreshAccountData = useCallback(async (): Promise<boolean> => {
    if (!userAccountId || !hederaService) {
      console.log('Cannot refresh: missing userAccountId or hederaService')
      return false
    }
    
    try {
      console.log('Refreshing account data...')
      const accountData = await hederaService.getAccount(userAccountId)
      
      if (accountData) {
        console.log('Account data refreshed successfully:', accountData)
        setAccount(accountData)
        return true
      } else {
        console.log('No account data found after refresh - account may not exist on contract')
        setAccount(null)
        return false
      }
    } catch (error) {
      console.error('Refresh failed:', error)
      return false
    }
  }, [userAccountId, hederaService])

  const loadAccountData = useCallback(async (accountId: string) => {
    if (!hederaService) {
      console.log('HederaService not initialized')
      setIsLoading(false)
      return
    }
    
    try {
      console.log('Loading account data for:', accountId)
      setIsLoading(true)

      // Add timeout to prevent infinite loading
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Account query timeout after 30 seconds')), 30000)
      )

      const accountDataPromise = hederaService.getAccount(accountId)
      const accountData = await Promise.race([accountDataPromise, timeoutPromise]) as PiggyBankAccount | null
      
      console.log('Account data loaded:', accountData)
      
      if (accountData) {
        console.log('Updating UI with account data')
        setAccount(accountData)
      } else {
        console.log('No account data returned - account may not exist on contract')
        setAccount(null)
      }
    } catch (error) {
      console.error('Failed to load account data:', error)
      setAccount(null)
      toast.error('Failed to load account data. Please try again.')
    } finally {
      console.log('Finishing account data load, setting loading to false')
      setIsLoading(false)
    }
  }, [hederaService])

  useEffect(() => {
    initializeHedera()
  }, [initializeHedera])

  useEffect(() => {
    if (userAccountId && hederaService) {
      console.log('UserAccount and HederaService ready, loading account data')
      loadAccountData(userAccountId)
    } else if (!userAccountId) {
      console.log('No user account, resetting states')
      setAccount(null)
      setIsLoading(false)
    }
  }, [userAccountId, hederaService, loadAccountData])

  // FIXED: Improved deposit handler with proper amount conversion
  const handleDeposit = async (amount: number) => {
    if (!hederaService || !userAccountId) {
      toast.error('Wallet not connected')
      return
    }

    if (contractStatus !== 'deployed') {
      toast.error('Smart contract not deployed. Please check contract configuration.')
      return
    }

    try {
      setIsLoading(true)
      
      // Convert HBAR to tinybars (1 HBAR = 100,000,000 tinybars)
      const hbarAmount = Math.floor(amount * 100000000)
      
      console.log('Depositing:', {
        hbarAmount,
        tinybars: hbarAmount,
        originalAmount: amount
      })

      await hederaService.deposit(hbarAmount, userAccountId)
      
      toast.success('Deposit transaction submitted!')
      
      // Enhanced refresh strategy
      await refreshAccountData()
      
      // Multiple refreshes to account for blockchain finality
      const refreshInterval = setInterval(async () => {
        const success = await refreshAccountData()
        if (success) {
          clearInterval(refreshInterval)
          toast.success('Deposit confirmed! Balance updated.')
        }
      }, 3000)
      
      // Fallback refresh
      setTimeout(() => {
        refreshAccountData()
        clearInterval(refreshInterval)
      }, 15000)

    } catch (error) {
      console.error('Deposit failed:', error)
      toast.error(`Deposit failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  }

  // FIXED: Improved stake handler with better error handling
  const handleStake = async (amount: number, withdrawalDate: Date) => {
    if (!hederaService || !userAccountId) {
      toast.error('Wallet not connected')
      return
    }

    if (contractStatus !== 'deployed') {
      toast.error('Smart contract not deployed. Please check contract configuration.')
      return
    }

    try {
      setIsLoading(true)
      const hbarAmount = Math.floor(amount * 100000000)
      
      console.log('Staking:', {
        hbarAmount,
        withdrawalDate: withdrawalDate.toISOString()
      })

      await hederaService.stake(hbarAmount, withdrawalDate, userAccountId)
      
      toast.success('Stake transaction submitted!')
      
      // Enhanced refresh strategy
      await refreshAccountData()
      
      const refreshInterval = setInterval(async () => {
        const success = await refreshAccountData()
        if (success) {
          clearInterval(refreshInterval)
          toast.success('Stake confirmed! Balance updated.')
        }
      }, 3000)
      
      setTimeout(() => {
        refreshAccountData()
        clearInterval(refreshInterval)
      }, 15000)
      
    } catch (error) {
      console.error('Stake failed:', error)
      toast.error(`Stake failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  }

  // FIXED: Improved withdraw handler
  const handleWithdraw = async (amount: number) => {
    if (!hederaService || !userAccountId) {
      toast.error('Wallet not connected')
      return
    }

    if (contractStatus !== 'deployed') {
      toast.error('Smart contract not deployed. Please check contract configuration.')
      return
    }

    try {
      setIsLoading(true)
      const hbarAmount = Math.floor(amount * 100000000)
      
      console.log('Withdrawing:', { hbarAmount })

      await hederaService.withdraw(hbarAmount, userAccountId)
      
      toast.success('Withdrawal transaction submitted!')
      
      await refreshAccountData()
      
      const refreshInterval = setInterval(async () => {
        const success = await refreshAccountData()
        if (success) {
          clearInterval(refreshInterval)
          toast.success('Withdrawal confirmed! Balance updated.')
        }
      }, 3000)
      
      setTimeout(() => {
        refreshAccountData()
        clearInterval(refreshInterval)
      }, 15000)
      
    } catch (error) {
      console.error('Withdrawal failed:', error)
      toast.error(`Withdrawal failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRequestTestTokens = async () => {
    if (!userAccountId) {
      toast.error('Wallet not connected')
      return
    }

    try {
      setIsRequestingTokens(true)
      
      // Redirect to Hedera Portal Faucet
      window.open(`https://portal.hedera.com/?network=testnet&accountId=${userAccountId}`, '_blank')
      
      toast.success('Opening testnet faucet... Please complete the request in the new tab.')
      
      // Auto-refresh balance after 30 seconds
      setTimeout(() => {
        if (userAccountId) {
          refreshAccountData()
          toast.success('Balance refreshed. Check if test tokens arrived!')
        }
      }, 30000)
      
    } catch (error) {
      console.error('Faucet request failed:', error)
      toast.error('Failed to open faucet. Please visit portal.hedera.com manually.')
    } finally {
      setIsRequestingTokens(false)
    }
  }

  // Show contract status warning
  const renderContractStatus = () => {
    if (contractStatus === 'not-deployed') {
      return (
        <div className="contract-warning animate-in">
          <div className="warning-content">
            <div className="warning-info">
              <h3>⚠️ Contract Not Deployed</h3>
              <p>
                The smart contract is not deployed at the specified address. 
                Please check your VITE_CONTRACT_ID environment variable.
              </p>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  if (!userAccountId) {
    return <HomePage />
  }

  return (
    <div className="app app-dashboard">
      <div className="orb orb-dashboard" />

      <header className="header dashboard-header">
        <div className="container">
          <div className="nav">
            <h1 className="logo">🐷 PiggyBank</h1>
            <div className="nav-actions">
              <WalletButton />
            </div>
          </div>
        </div>
      </header>
      
      <main className="main dashboard-main">
        <div className="container">
          {/* Contract Status Warning */}
          {renderContractStatus()}

          {/* Faucet Banner */}
          <div className="faucet-banner animate-in">
            <div className="faucet-content">
              <div className="faucet-info">
                <h3>🎁 Get Test Tokens</h3>
                <p>
                  Need HBAR to test PiggyBank? Get test HBAR for free to start staking and exploring the platform.
                </p>
              </div>
              <button
                className="btn btn-primary faucet-btn"
                onClick={handleRequestTestTokens}
                disabled={isRequestingTokens}
              >
                {isRequestingTokens ? 'Requesting...' : 'Get Test HBAR'}
              </button>
            </div>
          </div>

          {/* Dashboard */}
          <Dashboard
            account={account}
            userAccountId={userAccountId}
            isLoading={isLoading}
            onDeposit={handleDeposit}
            onStake={handleStake}
            onWithdraw={handleWithdraw}
            onRefreshAccount={refreshAccountData}
          />
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <ClientProviders>
      <AppContent />
    </ClientProviders>
  )
}

export default App