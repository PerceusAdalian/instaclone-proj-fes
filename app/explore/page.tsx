"use client";

import { useState } from "react";

export default function ExplorePage() {
    const [search, setSearch] = useState("");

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
            </div>
        </main>
    );
}