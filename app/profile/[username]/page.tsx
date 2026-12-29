import { profile } from "console";
import Profiles from "../page";  

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
    const { username } = await params;

    const profiles = Profiles();
    const profile = Object.prototype.hasOwnProperty.call(profiles, username)
        ? profiles[username as keyof typeof profiles]
        : undefined;
    if (!profile) {
        return (
            <div className="website-wrapper">
                <div className="centered">
                    <h1 className="header-default">Profile Not Found</h1>
                </div>
            </div>
        );
    }

    const renderUserName = () => {
        const hasSAsLastCharacter = username.endsWith('s');
        const titleSuffix = hasSAsLastCharacter ? `' Profile` : `'s Profile`;
        return (
            <>@<span className="userName">{username}</span><span>{titleSuffix}</span></>
        ) ;
    };

    return (
        <main className="website-wrapper">
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Instaclone</title>
            <div className="centered">
                <h1>{renderUserName()}</h1>
                <h2>Hi there, I'm {profile.fullName}</h2>
                <p>Followers: {profile.followers}</p>
                <p>{profile.bio}</p>
            </div>
        </main>
    );
}