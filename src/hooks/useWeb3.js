import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';

// Contract ABIs (minimal - only functions we use)
const KRISHIRAKSHA_ABI = [
  'function registerBatch(string memory _productName, string memory _variety, uint256 _quantity, string memory _dataHash, string memory _ipfsCID) external returns (uint256)',
  'function getBatch(uint256 _batchId) external view returns (tuple(uint256 batchId, string productName, string variety, uint256 quantity, address farmer, address currentOwner, uint8 status, uint256 registrationTime, bool finalized, string dataHash, string ipfsCID))',
  'function transferBatch(uint256 _batchId, address _to, uint8 _newStatus) external',
  'event BatchRegistered(uint256 indexed batchId, address indexed farmer, string productName, uint256 quantity)',
];

const BATCH_TRACEABILITY_ABI = [
  'function anchorBatch(uint256 id, string calldata dataHash) public',
  'function getBatch(uint256 id) public view returns (tuple(uint256 id, string dataHash, address submitter, uint256 timestamp))',
  'function verifyBatch(uint256 id, string calldata dataHash) public view returns (bool)',
  'event BatchAnchored(uint256 indexed id, string dataHash, address indexed submitter, uint256 timestamp)',
];

const KRISHISETU_ABI = [
  'function registerLot(string calldata crop, string calldata variety, uint256 weightKg, string calldata ipfsCID) external returns (uint256)',
  'function getLot(uint256 lotId) external view returns (uint256, address, string memory, string memory, uint256, string memory, address, bool, uint256, uint256)',
  'event LotCreated(uint256 indexed lotId, address indexed creator, string crop, uint256 weightKg, string ipfsCID)',
];

const POLYGON_MUMBAI_CONFIG = {
  chainId: '0x13881', // 80001 in hex
  chainName: 'Polygon Mumbai Testnet',
  nativeCurrency: {
    name: 'MATIC',
    symbol: 'MATIC',
    decimals: 18
  },
  rpcUrls: ['https://rpc-mumbai.maticvigil.com'],
  blockExplorerUrls: ['https://mumbai.polygonscan.com/']
};

/**
 * Custom hook for Web3 integration with Polygon Mumbai
 */
export const useWeb3 = () => {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isCorrectNetwork, setIsCorrectNetwork] = useState(false);
  const [error, setError] = useState(null);
  const [contracts, setContracts] = useState({
    krishiRaksha: null,
    batchTraceability: null,
    krishiSetu: null,
  });

  // Initialize provider
  useEffect(() => {
    const init = async () => {
      if (window.ethereum) {
        try {
          const ethersProvider = new ethers.BrowserProvider(window.ethereum);
          setProvider(ethersProvider);

          // Check if already connected
          const accounts = await ethersProvider.listAccounts();
          if (accounts.length > 0) {
            const ethSigner = await ethersProvider.getSigner();
            setSigner(ethSigner);
            setAccount(accounts[0].address);
            setIsConnected(true);

            // Check network
            const network = await ethersProvider.getNetwork();
            setChainId(network.chainId.toString());
            setIsCorrectNetwork(network.chainId.toString() === '80001');
          }
        } catch (err) {
          console.error('Error initializing provider:', err);
          setError(err.message);
        }
      }
    };

    init();
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setIsConnected(true);
        } else {
          setAccount(null);
          setIsConnected(false);
          setSigner(null);
        }
      };

      const handleChainChanged = (newChainId) => {
        setChainId(parseInt(newChainId, 16).toString());
        setIsCorrectNetwork(parseInt(newChainId, 16).toString() === '80001');
        window.location.reload(); // Recommended by MetaMask
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  // Initialize contracts when signer is available
  useEffect(() => {
    if (signer && isCorrectNetwork) {
      const krishiRakshaAddress = import.meta.env.VITE_KRISHIRAKSHA_CONTRACT_ADDRESS;
      const batchTraceabilityAddress = import.meta.env.VITE_BATCH_TRACEABILITY_CONTRACT_ADDRESS;
      const krishiSetuAddress = import.meta.env.VITE_KRISHISETU_CONTRACT_ADDRESS;

      setContracts({
        krishiRaksha: krishiRakshaAddress 
          ? new ethers.Contract(krishiRakshaAddress, KRISHIRAKSHA_ABI, signer)
          : null,
        batchTraceability: batchTraceabilityAddress
          ? new ethers.Contract(batchTraceabilityAddress, BATCH_TRACEABILITY_ABI, signer)
          : null,
        krishiSetu: krishiSetuAddress
          ? new ethers.Contract(krishiSetuAddress, KRISHISETU_ABI, signer)
          : null,
      });
    }
  }, [signer, isCorrectNetwork]);

  /**
   * Connect wallet
   */
  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      setError('MetaMask is not installed. Please install MetaMask to use blockchain features.');
      return false;
    }

    try {
      setError(null);
      const ethersProvider = new ethers.BrowserProvider(window.ethereum);
      
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      const ethSigner = await ethersProvider.getSigner();
      const address = await ethSigner.getAddress();
      const network = await ethersProvider.getNetwork();

      setProvider(ethersProvider);
      setSigner(ethSigner);
      setAccount(address);
      setChainId(network.chainId.toString());
      setIsConnected(true);
      setIsCorrectNetwork(network.chainId.toString() === '80001');

      // If not on Mumbai, prompt to switch
      if (network.chainId.toString() !== '80001') {
        await switchToMumbai();
      }

      return true;
    } catch (err) {
      console.error('Error connecting wallet:', err);
      setError(err.message);
      return false;
    }
  }, []);

  /**
   * Disconnect wallet
   */
  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setIsConnected(false);
    setContracts({
      krishiRaksha: null,
      batchTraceability: null,
      krishiSetu: null,
    });
  }, []);

  /**
   * Switch to Polygon Mumbai network
   */
  const switchToMumbai = useCallback(async () => {
    if (!window.ethereum) return false;

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: POLYGON_MUMBAI_CONFIG.chainId }],
      });
      setIsCorrectNetwork(true);
      return true;
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [POLYGON_MUMBAI_CONFIG],
          });
          setIsCorrectNetwork(true);
          return true;
        } catch (addError) {
          console.error('Error adding Mumbai network:', addError);
          setError('Failed to add Mumbai network to MetaMask');
          return false;
        }
      }
      console.error('Error switching network:', switchError);
      setError('Failed to switch to Mumbai network');
      return false;
    }
  }, []);

  /**
   * Get MATIC balance
   */
  const getBalance = useCallback(async () => {
    if (!provider || !account) return null;

    try {
      const balance = await provider.getBalance(account);
      return ethers.formatEther(balance);
    } catch (err) {
      console.error('Error getting balance:', err);
      return null;
    }
  }, [provider, account]);

  return {
    // State
    account,
    provider,
    signer,
    chainId,
    isConnected,
    isCorrectNetwork,
    error,
    contracts,
    
    // Methods
    connectWallet,
    disconnectWallet,
    switchToMumbai,
    getBalance,
  };
};

export default useWeb3;
