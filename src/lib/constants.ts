// 🔥 여기에 네 NFT 컨트랙트 주소만 정확하게 반영해줌
export const contractAddress =
  '0x93C30ecD6b372618b7CE36914794DfAe3B834AE0'

// 🔹 Sepolia Chain ID
export const SEPOLIA_CHAIN_ID = 11155111

// 🔹 MetaMask 네트워크 추가 기능용 객체
export const SEPOLIA_NETWORK = {
  chainId: `0x${SEPOLIA_CHAIN_ID.toString(16)}`,
  chainName: 'Sepolia',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://sepolia.infura.io/v3/'], // 필요시 개인 Infura 키 추가 가능
  blockExplorerUrls: ['https://sepolia.etherscan.io/'],
}
