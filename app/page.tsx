import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="website-wrapper">
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Instaclone</title>
      <div className="centered">
        <h1 className="header-default">
          Welcome to Instaclone!
        </h1>
        <div className="content">
          <p>Discover amazing content from creators you follow.</p>
          <div className="content__buttons">
            <button className="button">
              <Link href="/reels" passHref>
                Reels
              </Link>
            </button>
            <button className="button">
              <Link href="/profile" passHref>
                All Profiles
              </Link>
            </button>
            <button className="button">
              <Link href="/explore" passHref>
                Expore
              </Link>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
