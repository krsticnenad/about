import { Box } from "@chakra-ui/react";
import { FC } from "react";
import ThemedHeading from "../common/typography/heading";
import pricingCardStyles from "./pricing-card.style";
import FlexContainer from "../layout/flex-container";
import BenefitItem from "../benefit-item";
import ThemedText from "../common/typography/text";
import PromoPill from "../pill/promo";
import { Benefit, PromoCardProps } from "./promo-card";

const PricingCard: FC<PromoCardProps> = ({
  promo,
  credits,
  price,
  priceDescription,
  benefits,
}) => {
  return (
    <FlexContainer
      shadow="md"
      {...pricingCardStyles.wrapper}
      alignSelf={"stretch"}
    >
      <Box {...pricingCardStyles.credits}>
        <FlexContainer
          minHeight={"44px"}
          direction="row"
          justify="space-between"
          align="center"
        >
          <ThemedHeading fontWeight="bold">{credits}</ThemedHeading>
          {promo && <PromoPill title="Specijalna" highlight="Ponuda" />}
        </FlexContainer>
      </Box>
      <Box height={"100%"} {...pricingCardStyles.content}>
        <FlexContainer gap={"24px"}>
          <Box>
            <FlexContainer>
              <ThemedText textStyle="xl" fontWeight="bold">
                {price}
              </ThemedText>
              <ThemedText mt="8px" color="secondary" textStyle="sm">
                {priceDescription}
              </ThemedText>
            </FlexContainer>
          </Box>
          {benefits && benefits.length > 0 && (
            <FlexContainer gap={"16px"}>
              <ThemedText color="secondary" fontWeight="bold">
                Karakteristike plana:
              </ThemedText>
              <FlexContainer gap={1}>
                {benefits.map((benefit: Benefit, index: number) => (
                  <BenefitItem
                    key={index}
                    state={benefit.included ? "marked" : "unmarked"}
                  >
                    {benefit.benefit}
                  </BenefitItem>
                ))}
              </FlexContainer>
            </FlexContainer>
          )}
        </FlexContainer>
      </Box>
    </FlexContainer>
  );
};

export default PricingCard;
