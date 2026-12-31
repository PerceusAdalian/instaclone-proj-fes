"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import profiles from "../profiles";

export default function ExplorePage() {
    const [search, setSearch] = useState("");
    const router = useRouter();
    const normalizedSearch = search.trim().toLowerCase();
    const matchingProfiles = Object.entries(profiles).filter(([username, profile]) => {
        return normalizedSearch.length > 0 && (
            username.toLowerCase().includes(normalizedSearch)
            || profile.fullName.toLowerCase().includes(normalizedSearch)
        );
    });

    function handleSearch() {
        if (matchingProfiles[0]) {
            router.push(`/profile/${matchingProfiles[0][0]}`);
        }
    }

    return (
        <main className="website-wrapper">
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Instaclone</title>
            <div className="centered">
                <h1>Explore</h1>
                <input
                    className="input-field"
                    value={search}
                    placeholder="Search for a user"
                    onChange={(event) => setSearch(event.target.value)}
                />
                <div className="row">
                    <Link className="button" href={"/"}>Go Home</Link>
                    <button className="button" onClick={handleSearch}>Search</button>
                    {normalizedSearch && matchingProfiles.length === 0 && (
                        <p className="error--artifact">No profiles found.</p>
                    )}
                </div>
                
                {matchingProfiles.map(([username, profile]) => (
                    <div className="profile--preview" key={username}>
                        <Link href={`/profile/${username}`}>
                            {profile.fullName} (@{username})
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
}