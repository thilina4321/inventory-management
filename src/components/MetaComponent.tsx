import Head from "next/head";
import { FC } from "react";

type Props = {
  title: string;
};

const MetaComponent: FC<Props> = ({ title }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={`Join us ${title}`} />
      </Head>
    </>
  );
};

export default MetaComponent;
