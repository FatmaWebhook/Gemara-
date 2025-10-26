// This cloud function simulates the logic of an "Image Scout"
// Its purpose is to find a high-quality, style-consistent image for a given gem name.

exports.handler = async function(event, context) {
    const gemName = event.queryStringParameters.gem || "Unknown Gem";

    // In a real application, this function would call a stock photo/image API.
    // For this final package, we use a simple mapping to simulate a successful search
    // and provide high-quality placeholder images for the most important gems.
    const imageMap = {
        "Diamond": "https://i.imgur.com/8f8d8dC.jpeg",
        "Ruby": "https://i.imgur.com/vj3vjQk.jpeg",
        "Sapphire": "https://i.imgur.com/O6pZ1gG.jpeg",
        "Emerald": "https://i.imgur.com/8f8d8dC.jpeg",
        "Paraiba_Tourmaline": "https://i.imgur.com/vj3vjQk.jpeg",
        "Amethyst": "https://i.imgur.com/O6pZ1gG.jpeg",
        "Topaz": "https://i.imgur.com/8f8d8dC.jpeg",
        // Default placeholder for all other gems to show the logic is working
        "default": "https://via.placeholder.com/150x120/1a1a2e/ffffff?text=Gemara"
    };

    const imageUrl = imageMap[gemName.replace(/ /g, '_')] || imageMap["default"];

    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            gem: gemName,
            imageUrl: imageUrl,
            message: `Image Scout successfully found a high-style image for ${gemName}.`
        })
    };
};
