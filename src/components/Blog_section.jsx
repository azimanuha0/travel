import React from "react";

export default function Blog_section() {
    return (
        <section className="blog-section">
            <h2>Latest Blog Posts</h2>
            <article className="blog-post">
                <h3>Exploring the Hidden Gems of Bali</h3>
                <p>Bali is known for its beautiful beaches and vibrant culture, but there are many hidden gems waiting to be discovered. From secluded waterfalls to traditional villages, join us as we explore the lesser-known side of this tropical paradise.</p>
                <a href="#">Read more...</a>
            </article>
            <article className="blog-post">
                <h3>A Foodie's Guide to Tokyo</h3>
                <p>Tokyo is a food lover's dream, offering everything from street food to Michelin-starred restaurants. In this blog post, we take you on a culinary journey through the city, highlighting must-try dishes and where to find them.</p>
                <a href="#">Read more...</a>
            </article>
            <article className="blog-post">
                <h3>Top 10 Travel Tips for Solo Travelers</h3>
                <p>Traveling solo can be an incredibly rewarding experience, but it also comes with its own set of challenges. In this post, we share our top 10 travel tips for solo travelers to help you make the most of your adventure.</p>
                <a href="#">Read more...</a>
            </article>
        </section>
    );
}