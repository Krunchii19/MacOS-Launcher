
const app = Application.currentApplication();
app.includeStandardAdditions = true;

const launcherName = "Launcher (V1.0 Windows Edition)";

while (true) {

    const category = app.chooseFromList(
        ["🎮 Games", "🌐 Apps", "🛠 Other", "❌ Exit"],
        {
            withTitle: launcherName,
            withPrompt: "Choose a category:"
        }
    );

    if (!category || category.length === 0) break;

    const selectedCategory = category[0];

    if (selectedCategory === "❌ Exit") break;

    let apps = [];

    if (selectedCategory === "🎮 Games") {
        apps = ["Roblox", "OneClient", "Modrinth"];
    }

    else if (selectedCategory === "🌐 Apps") {
        apps = [
            "Brave Browser",
            "Google Chrome",
            "Safari",
            "YouTube"
        ];
    }

    else if (selectedCategory === "🛠 Other") {
        apps = ["Blender"];
    }

    const selectedApp = app.chooseFromList(
        apps,
        {
            withTitle: launcherName,
            withPrompt: "Choose an application:",
            okButtonName: "OPEN",
            cancelButtonName: "BACK"
        }
    );

    if (!selectedApp || selectedApp.length === 0) continue;

    const name = selectedApp[0];

    try {
        const paths = {
            "Modrinth": "/Applications/Modrinth.app",
            "OneClient": "/Applications/OneClient.app",
            "YouTube": "/Applications/YouTube.app"
        };

        if (paths[name]) {
            app.doShellScript(
                "open " + "'" + paths[name] + "'"
            );
        } else {
            app.launchApplication(name);
        }

    } catch (error) {
        app.displayDialog(
            "Could not open " + name + ".\n" + error
        );
    }
}
