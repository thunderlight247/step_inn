declare module "three";

declare module "vanta/dist/vanta.net.min" {
  type VantaEffect = { destroy: () => void; resize?: () => void };
  const NET: (options: Record<string, unknown>) => VantaEffect;
  export default NET;
}
