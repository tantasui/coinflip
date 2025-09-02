import { useCurrentAccount, useSignTransaction } from "@mysten/dapp-kit";
import { Container, Flex, Heading, TextField, Button } from "@radix-ui/themes";
import toast from "react-hot-toast";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, HOUSE_ID } from "../constants";
import { useState } from "react";
import { suiClient } from "../networkConfig";
import { formatSui } from "../utils";
import invariant from "tiny-invariant";
import { CoinAnimation } from "./CoinAnimation";

interface FlipEvent {
  result: boolean;
  amount_in: string;
  amount_out: string;
  fee: string;
}

const POW_9 = 10 ** 9;

export function Flip() {
  const [deposit, setDeposit] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipResult, setFlipResult] = useState<boolean | null>(null);
  const account = useCurrentAccount();
  const { mutateAsync: signTransaction } = useSignTransaction();

  const executeFlip = async () => {
    try {
      invariant(account, "Account not found");
      invariant(+deposit > 0, "Deposit must be greater than 0");

      // Start the coin flip animation
      setIsFlipping(true);
      setFlipResult(null);

      const tx = new Transaction();
      tx.setSender(account.address);

      const suiCoin = tx.splitCoins(tx.gas, [tx.pure.u64(deposit * POW_9)]);

      tx.moveCall({
        package: PACKAGE_ID,
        module: "coin_flip",
        function: "flip",
        typeArguments: [],
        arguments: [tx.object(HOUSE_ID), tx.object.random(), suiCoin],
      });

      const { bytes, signature } = await signTransaction({
        transaction: tx,
      });

      const result = await suiClient.executeTransactionBlock({
        transactionBlock: bytes,
        signature,
        options: {
          showEvents: true,
        },
      });

      const content = result.events?.[0]?.parsedJson as FlipEvent;
      invariant(content, "Content not found");

      const gameResult = content.result;

      // Wait for animation to complete before showing result
      setTimeout(() => {
        setIsFlipping(false);
        setFlipResult(gameResult);
        
        toast.success(
          `Flip Result: ${gameResult ? "Win" : "Lose"} ${formatSui(
            content.amount_out,
          )} SUI`,
        );
      }, 2000); // Match the animation duration

    } catch (error) {
      setIsFlipping(false);
      setFlipResult(null);
      toast.error("Flip failed");
    }
  };



  return (
    <Container my="2">
      <Heading mb="2">Flip</Heading>
      
      <CoinAnimation isFlipping={isFlipping} result={flipResult} />
      
      <Flex direction="column" gap="2" width="50rem" mb="2rem" mt="2rem">
        <TextField.Root
          type="number"
          value={deposit}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setDeposit(Number(e.target.value))
          }
          disabled={isFlipping}
        />
      </Flex>
      <Button onClick={executeFlip} disabled={isFlipping}>
        {isFlipping ? "Flipping..." : "Flip"}
      </Button>
    </Container>
  );
}
