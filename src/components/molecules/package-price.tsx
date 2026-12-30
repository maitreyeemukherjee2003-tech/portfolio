type PackagePriceProps = { price: number; monthly: boolean };

export function PackagePrice({ price, monthly }: PackagePriceProps) {
  return (
    <p className="font-sans text-display font-medium tracking-tight text-primary">
      £{price}
      {monthly && <span className="text-base tracking-normal text-muted-foreground"> / month</span>}
    </p>
  );
}
