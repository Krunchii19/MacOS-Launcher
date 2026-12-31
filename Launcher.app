
property launcherName : "Launcher (V1.3)"

on run
	repeat
		set mainChoice to choose from list {"🎮 Games", "🌐 Apps", "🛠 Other", "❌ Exit"} with title launcherName with prompt "Choose a category:"
		
		if mainChoice is false then return
		
		set mainChoice to item 1 of mainChoice
		
		if mainChoice is "❌ Exit" then return
		
		-- GAMES
		if mainChoice is "🎮 Games" then
			set appList to {"Roblox", "OneClient", "Modrinth"}
			
			-- APPS
		else if mainChoice is "🌐 Apps" then
			set appList to {"Brave Browser", "Google Chrome", "Safari", "YouTube"}
			
			-- OTHER
		else if mainChoice is "🛠 Other" then
			set appList to {"Blender"}
		end if
		
		set selectedApp to choose from list appList with title launcherName with prompt "Choose an app:" OK button name "OPEN" cancel button name "BACK"
		
		if selectedApp is not false then
			set selectedApp to item 1 of selectedApp
			
			try
				-- MODRINTH
				if selectedApp is "Modrinth" then
					do shell script "open " & quoted form of "/Applications/Modrinth App.app"
					
					-- ONECLIENT
				else if selectedApp is "OneClient" then
					do shell script "open " & quoted form of "/Applications/OneClient.app"
					
					-- YOUTUBE
				else if selectedApp is "YouTube" then
					do shell script "open " & quoted form of "/Applications/YouTube.app"
					
					-- ALL OTHER APPS
				else
					do shell script "open -a " & quoted form of selectedApp
				end if
				
			on error errMsg
				display dialog "Could not open " & selectedApp & ":" & return & errMsg buttons {"OK"} default button "OK"
			end try
		end if
	end repeat
end run
