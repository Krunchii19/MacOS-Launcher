
const { exec } = require("child_process");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const categories = {
    "Games": ["Roblox", "OneClient", "Modrinth"],
    "Apps": ["Brave Browser", "Google Chrome", "Safari", "YouTube"],
    "Other": ["Blender"]
};

const commands = {
    "Roblox": 'start "" "roblox://"',
    "OneClient": 'start "" "OneClient"',
    "Modrinth": 'start "" "Modrinth"',
    "Brave Browser": 'start "" "brave"',
    "Google Chrome": 'start "" "chrome"',
    "Safari": 'start "" "https://www.apple.com/safari/"',
    "YouTube": 'start "" "https://www.youtube.com"',
    "Blender": 'start "" "blender"'
};

function launch(name) {
    exec(commands[name], (error) => {
        if (error) {
            console.log(`Could not open ${name}. Check that it is installed.`);
        }
    });
}

function menu() {
    console.clear();
    console.log("==========================");
    console.log("       MY LAUNCHER");
    console.log("==========================");
    console.log("1. 🎮 Games");
    console.log("2. 🌐 Apps");
    console.log("3. 🛠 Other");
    console.log("4. Exit");

    rl.question("\nChoose a category: ", answer => {
        const choices = {
            "1": "Games",
            "2": "Apps",
            "3": "Other"
        };

        if (answer === "4") {
            rl.close();
            return;
        }

        const category = choices[answer];

        if (!category) {
            menu();
            return;
        }

        appMenu(category);
    });
}

function appMenu(category) {
    console.clear();

    console.log("==========================");
    console.log(`       ${category}`);
    console.log("==========================");

    const apps = categories[category];

    apps.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });

    console.log(`${apps.length + 1}. Back`);

    rl.question("\nChoose an application: ", answer => {
        const index = Number(answer) - 1;

        if (index === apps.length) {
            menu();
            return;
        }

        if (index < 0 || index >= apps.length || !Number.isInteger(index)) {
            appMenu(category);
            return;
        }

        launch(apps[index]);

        setTimeout(() => appMenu(category), 500);
    });
}

menu();
