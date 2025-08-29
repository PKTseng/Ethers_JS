// 导入ethers包
import { ethers } from 'ethers'
// playcode免费版不能安装ethers，用这条命令，需要从网络上import包（把上面这行注释掉）
// import { ethers } from "https://cdnjs.cloudflare.com/ajax/libs/ethers/6.2.3/ethers.js";

// 使用免费的公共RPC端点连接以太坊网络
// const ALCHEMY_MAINNET_URL = 'https://eth-mainnet.g.alchemy.com/v2/oKmOQKbneVkxgHZfibs-iFhIlIAl6HDN'
const ETHEREUM_MAINNET_URL = 'https://ethereum.publicnode.com'
const provider = new ethers.JsonRpcProvider(ETHEREUM_MAINNET_URL)

const main = async () => {
  // 查询vitalik的ETH余额
  const balance = await provider.getBalance(`vitalik.eth`)
  // 将余额输出在console
  console.log(`ETH Balance of vitalik: ${ethers.formatEther(balance)} ETH`)
}
main()
