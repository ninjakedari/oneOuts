console.log("Layout loaded")
import Head from 'next/head';


export const Example: React.FC = () => {
    return (<>
        <Head>
        <title>Ninja Kedari &mdash; student &amp; developer</title>
        <meta
          name="description"
          content="Personal portfolio of Ninja Kedari, CS student and developer . Exploring systems, HCI, and web performance."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <h1>meowmeowmeow</h1>
    </>)
}