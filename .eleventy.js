const crypto = require("node:crypto");
const fs = require("node:fs");

module.exports = function(eleventyConfig) {
    // Copy the `assets` directory to the output
    eleventyConfig.addPassthroughCopy("assets");

    // {{ "/assets/site.css" | versioned }} adds a fingerprint of the file to its address.
    // A changed file gets a new address, so a browser never pairs a new page with an old copy.
    eleventyConfig.addFilter("versioned", (url) => {
        const hash = crypto.createHash("sha256").update(fs.readFileSync(`.${url}`)).digest("hex").slice(0, 10);
        return `${url}?v=${hash}`;
    });
    
    return {
        dir: {
            input: ".",
            output: "_site",
            includes: "_includes",
            layouts: "_includes/layouts"
        }
    };
}; 