
const { exec } = require("child_process");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const categories = {
    "Games": [
        "Roblox",
        "OneClient",
        "Modrinth"
    ],

    "Apps": [
        "Brave Browser",
        "Google Chrome",
        "Microsoft Edge",
        "YouTube"
    ],

    "Other": [
        "Blender"
    ]
};

const commands = {
    "Roblox": 'start "" "roblox://"',
    "OneClient": 'start "" "OneClient"',
    "Modrinth": 'start "" "Modrinth App"',
    "Brave Browser": 'start "" "brave"',
    "Google Chrome": 'start "" "chrome"',
    "Microsoft Edge": 'start "" "msedge"',
    "YouTube": 'start "" "https://www.youtube.com"',
    "Blender": 'start "" "blender"'
};

function launch(name) {
    console.log(`Opening ${name}...`);

    exec(commands[name], (error) => {
        if (error) {
            console.log(`Could not open ${name}.`);
            console.log("Check that the application is installed.");
        }
    });
}

function menu() {
    console.clear();

    console.log("================================");
    console.log("      Windows Launcher V1.0     ");
    console.log("================================");
    console.log("");
    console.log("  1. 🎮 Games");
    console.log("  2. 🌐 Apps");
    console.log("  3. 🛠 Other");
    console.log("  4. ❌ Exit");
    console.log("");

    rl.question("Choose a category: ", answer => {

        const choices = {
            "1": "Games",
            "2": "Apps",
            "3": "Other"
        };

        if (answer === "4") {
            console.log("Closing My Launcher...");
            rl.close();
            return;
        }

        const category = choices[answer];

        if (!category) {
            console.log("Invalid choice!");
            return menu();
        }

        appMenu(category);
    });
}

function appMenu(category) {
    console.clear();

    console.log("================================");
    console.log(`           ${category}`);
    console.log("================================");
    console.log("");

    const apps = categories[category];

    apps.forEach((name, index) => {
        console.log(`  ${index + 1}. ${name}`);
    });

    console.log(`  ${apps.length + 1}. ← Back`);
    console.log("");

    rl.question("Choose an application: ", answer => {

        const index = Number(answer) - 1;

        if (index === apps.length) {
            return menu();
        }

        if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= apps.length
        ) {
            console.log("Invalid choice!");
            return appMenu(category);
        }

        launch(apps[index]);

        setTimeout(() => {
            appMenu(category);
        }, 1000);
    });
}

menu();
