import { useAccount, useContractRead } from "wagmi";
import { NFT_ADDR } from "@/config";
import contractABI from "@/config/ABI/nft.json";
import { useState } from "react";
import LazyloadImage from "../Lazyload/LazyloadImage";
import { toast } from "react-toastify";

export default function Inventory() {
  const { address } = useAccount();
  const [isOpen, setIsOpen] = useState(false);

  // Fetch user's NFTs
  const { data: tokenIds, isLoading, error } = useContractRead({
    address: NFT_ADDR as `0x${string}`,
    abi: contractABI,
    functionName: "walletOfOwner",
    args: [address],
  });

  if (error) {
    console.error("Error fetching NFTs:", error);
    toast.error("Failed to load NFTs");
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#00d168] font-bold rounded-full h-[50px] hover:opacity-55 duration-200 px-8"
      >
        Inventory
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-[#0b0909d9] border border-gray-700 rounded-xl p-4 w-[300px] max-h-[400px] overflow-y-auto z-50">
          {isLoading ? (
            <div className="flex justify-center py-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00d168]"></div>
            </div>
          ) : tokenIds && tokenIds.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {(tokenIds as bigint[]).map((tokenId) => (
                <div 
                  key={tokenId.toString()} 
                  className="inventory-item bg-[#1a1a1a] p-3 rounded-lg hover:bg-[#252525] transition-colors"
                >
                  <LazyloadImage 
                    src={`https://ipfs.io/ipfs/YOUR_IPFS_CID/${tokenId}.png`} 
                    height={200}
                    isRound={true}
                  />
                  <div className="mt-2 text-center">
                    <p className="text-white font-medium">Token ID: {tokenId.toString()}</p>
                    <button 
                      className="mt-1 text-[#00d168] text-sm hover:underline"
                      onClick={() => navigator.clipboard.writeText(tokenId.toString())}
                    >
                      Copy ID
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white text-center py-4">No NFTs found in your wallet</p>
          )}
        </div>
      )}
    </div>
  );
}