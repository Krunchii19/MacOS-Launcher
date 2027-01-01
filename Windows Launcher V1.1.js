
const { spawn } = require("child_process");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const VERSION = "Launcher (V1.4)";

function ask(question) {
    return new Promise(resolve => {
        rl.question(question, answer => resolve(answer.trim()));
    });
}

function openTarget(target) {
    spawn("cmd", ["/c", "start", "", target], {
        detached: true,
        stdio: "ignore",
        windowsHide: true
    }).unref();
}

async function menu(title, options) {
    console.clear();
    console.log("================================");
    console.log(`       ${VERSION}`);
    console.log("================================");
    console.log(`\n${title}\n`);

    options.forEach((option, index) => {
        console.log(`${index + 1}. ${option}`);
    });

    console.log("");

    const answer = await ask("Choose an option: ");
    const choice = Number(answer);

    if (!Number.isInteger(choice) || choice < 1 || choice > options.length) {
        console.log("\nInvalid option.");
        await ask("Press Enter to continue...");
        return null;
    }

    return choice;
}

const categories = {
    Games: [
        { name: "Roblox", target: "roblox://" },
        { name: "OneClient", target: "OneClient" },
        { name: "Modrinth", target: "Modrinth App" }
    ],

    Apps: [
        { name: "Brave Browser", target: "brave" },
        { name: "Google Chrome", target: "chrome" },
        { name: "Microsoft Edge", target: "msedge" },
        { name: "YouTube", target: "https://www.youtube.com" }
    ],

    Other: [
        { name: "Blender", target: "blender" }
    ]
};

async function openCategory(category) {
    const apps = categories[category];

    const choice = await menu(category, [
        ...apps.map(app => app.name),
        "Back"
    ]);

    if (choice === null || choice === apps.length + 1) return;

    const app = apps[choice - 1];

    openTarget(app.target);

    console.log(`Opening ${app.name}...`);
    await new Promise(resolve => setTimeout(resolve, 1000));
}

async function main() {
    while (true) {
        const choice = await menu("Launcher V1.1", [
            "🎮 Games",
            "🌐 Apps",
            "🛠 Other",
            "❌ Exit"
        ]);

        if (choice === null) continue;

        if (choice === 4) break;

        const categoryNames = ["Games", "Apps", "Other"];
        await openCategory(categoryNames[choice - 1]);
    }

    console.clear();
    console.log(`${VERSION} closed.`);
    rl.close();
}

main().catch(error => {
    console.error("Launcher error:", error);
    rl.close();
});

