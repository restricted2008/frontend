import { useState, useCallback } from 'react';
import { useWeb3 } from './useWeb3';
import { ethers } from 'ethers';

/**
 * Custom hook for blockchain batch operations
 */
export const useBlockchainBatch = () => {
  const { contracts, isConnected, isCorrectNetwork } = useWeb3();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [txHash, setTxHash] = useState(null);

  /**
   * Register a batch on blockchain
   */
  const registerBatch = useCallback(async (batchData) => {
    if (!isConnected || !isCorrectNetwork) {
      setError('Please connect to Polygon Mumbai network');
      return null;
    }

    if (!contracts.krishiRaksha) {
      setError('Contract not initialized');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      const { productName, variety, quantity, dataHash, ipfsCID } = batchData;

      // Call smart contract
      const tx = await contracts.krishiRaksha.registerBatch(
        productName,
        variety || '',
        BigInt(Math.floor(quantity)), // Quantity in kg
        dataHash || '',
        ipfsCID || ''
      );

      setTxHash(tx.hash);
      console.log('Transaction sent:', tx.hash);

      // Wait for confirmation
      const receipt = await tx.wait();
      console.log('Transaction confirmed:', receipt);

      // Extract batchId from event
      const event = receipt.logs.find(log => {
        try {
          const parsed = contracts.krishiRaksha.interface.parseLog(log);
          return parsed?.name === 'BatchRegistered';
        } catch {
          return false;
        }
      });

      let onChainBatchId = null;
      if (event) {
        const parsed = contracts.krishiRaksha.interface.parseLog(event);
        onChainBatchId = parsed.args.batchId.toString();
      }

      setLoading(false);
      return {
        success: true,
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        onChainBatchId,
      };
    } catch (err) {
      console.error('Error registering batch:', err);
      setError(err.message || 'Failed to register batch on blockchain');
      setLoading(false);
      return null;
    }
  }, [contracts, isConnected, isCorrectNetwork]);

  /**
   * Anchor batch hash (lightweight option)
   */
  const anchorBatch = useCallback(async (batchId, dataHash) => {
    if (!isConnected || !isCorrectNetwork) {
      setError('Please connect to Polygon Mumbai network');
      return null;
    }

    if (!contracts.batchTraceability) {
      setError('BatchTraceability contract not initialized');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      // Convert batchId to uint256
      const batchIdUint = BigInt(batchId);

      // Call smart contract
      const tx = await contracts.batchTraceability.anchorBatch(batchIdUint, dataHash);
      setTxHash(tx.hash);
      console.log('Transaction sent:', tx.hash);

      // Wait for confirmation
      const receipt = await tx.wait();
      console.log('Transaction confirmed:', receipt);

      setLoading(false);
      return {
        success: true,
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber,
      };
    } catch (err) {
      console.error('Error anchoring batch:', err);
      setError(err.message || 'Failed to anchor batch on blockchain');
      setLoading(false);
      return null;
    }
  }, [contracts, isConnected, isCorrectNetwork]);

  /**
   * Get batch from blockchain
   */
  const getBatch = useCallback(async (onChainBatchId) => {
    if (!contracts.krishiRaksha) {
      return null;
    }

    try {
      const batchIdUint = BigInt(onChainBatchId);
      const batch = await contracts.krishiRaksha.getBatch(batchIdUint);

      return {
        batchId: batch.batchId.toString(),
        productName: batch.productName,
        variety: batch.variety,
        quantity: batch.quantity.toString(),
        farmer: batch.farmer,
        currentOwner: batch.currentOwner,
        status: batch.status,
        registrationTime: new Date(Number(batch.registrationTime) * 1000),
        finalized: batch.finalized,
        dataHash: batch.dataHash,
        ipfsCID: batch.ipfsCID,
      };
    } catch (err) {
      console.error('Error getting batch from blockchain:', err);
      return null;
    }
  }, [contracts]);

  /**
   * Verify batch hash
   */
  const verifyBatch = useCallback(async (batchId, dataHash) => {
    if (!contracts.batchTraceability) {
      return false;
    }

    try {
      const batchIdUint = BigInt(batchId);
      const isValid = await contracts.batchTraceability.verifyBatch(batchIdUint, dataHash);
      return isValid;
    } catch (err) {
      console.error('Error verifying batch:', err);
      return false;
    }
  }, [contracts]);

  /**
   * Transfer batch
   */
  const transferBatch = useCallback(async (onChainBatchId, toAddress, newStatus) => {
    if (!isConnected || !isCorrectNetwork) {
      setError('Please connect to Polygon Mumbai network');
      return null;
    }

    if (!contracts.krishiRaksha) {
      setError('Contract not initialized');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      const batchIdUint = BigInt(onChainBatchId);
      const statusEnum = mapStatusToEnum(newStatus);

      const tx = await contracts.krishiRaksha.transferBatch(
        batchIdUint,
        toAddress,
        statusEnum
      );

      setTxHash(tx.hash);
      const receipt = await tx.wait();

      setLoading(false);
      return {
        success: true,
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber,
      };
    } catch (err) {
      console.error('Error transferring batch:', err);
      setError(err.message || 'Failed to transfer batch');
      setLoading(false);
      return null;
    }
  }, [contracts, isConnected, isCorrectNetwork]);

  /**
   * Register lot on KrishiSetu
   */
  const registerLot = useCallback(async (lotData) => {
    if (!isConnected || !isCorrectNetwork) {
      setError('Please connect to Polygon Mumbai network');
      return null;
    }

    if (!contracts.krishiSetu) {
      setError('KrishiSetu contract not initialized');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      setTxHash(null);

      const { crop, variety, weightKg, ipfsCID } = lotData;

      const tx = await contracts.krishiSetu.registerLot(
        crop,
        variety || '',
        BigInt(Math.floor(weightKg)),
        ipfsCID || ''
      );

      setTxHash(tx.hash);
      const receipt = await tx.wait();

      // Extract lotId from event
      const event = receipt.logs.find(log => {
        try {
          const parsed = contracts.krishiSetu.interface.parseLog(log);
          return parsed?.name === 'LotCreated';
        } catch {
          return false;
        }
      });

      let lotId = null;
      if (event) {
        const parsed = contracts.krishiSetu.interface.parseLog(event);
        lotId = parsed.args.lotId.toString();
      }

      setLoading(false);
      return {
        success: true,
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        lotId,
      };
    } catch (err) {
      console.error('Error registering lot:', err);
      setError(err.message || 'Failed to register lot on blockchain');
      setLoading(false);
      return null;
    }
  }, [contracts, isConnected, isCorrectNetwork]);

  return {
    // State
    loading,
    error,
    txHash,

    // Methods
    registerBatch,
    anchorBatch,
    getBatch,
    verifyBatch,
    transferBatch,
    registerLot,
  };
};

// Helper function to map status
const mapStatusToEnum = (status) => {
  const statusMap = {
    'REGISTERED': 0,
    'IN_TRANSIT': 1,
    'DELIVERED': 2,
    'RETAIL': 3,
    'SOLD': 4,
    'FLAGGED': 5,
  };
  return statusMap[status] ?? 0;
};

export default useBlockchainBatch;
