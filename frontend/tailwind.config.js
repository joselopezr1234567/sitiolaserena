module.exports = {
    content: ["./*.html", "./*.js"],
    corePlugins: {
        preflight: false
    },
    theme: {
        extend: {
            colors: {
                ninfa: {
                    brown: "#7B4B00",
                    red: "#FF0000",
                    gold: "#FFD700"
                }
            },
            fontFamily: {
                rozha: ["Rozha One", "Arial", "sans-serif"]
            }
        }
    }
};
