import { CtaBanner, Icon, LinkButton } from "velune-ui";
import { SITE } from "@/lib/site";

// One compact bridge to the commercial storefront. Everything for sale lives there, not here.
export default function AkarcodeBridgeCard() {
  return (
    <CtaBanner
      title="Looking for digital products or a custom build?"
      description="My commercial side lives at Akarcode Studio: ready-made digital products, free resources and custom service packages."
      actions={
        <LinkButton href={SITE.akarcode} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" rightIcon={<Icon name="external" size={15} touch="none" />}>
          Visit Akarcode Studio
        </LinkButton>
      }
    />
  );
}
