declare module "lucide-react/dist/esm/icons/github" {
  import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

  type GithubProps = SVGProps<SVGSVGElement> & {
    size?: string | number;
    absoluteStrokeWidth?: boolean;
  };

  const Github: ForwardRefExoticComponent<GithubProps & RefAttributes<SVGSVGElement>>;
  export default Github;
}
