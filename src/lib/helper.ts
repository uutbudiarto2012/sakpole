export function shortenAddress(address: string, chars = 0) {
  if (!address) return "";
  return `${address.substring(0, chars)}...${address.substring(address.length - chars)}`;
}