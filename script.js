

document.getElementById("capsuleForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;
    const openDate = document.getElementById("openDate").value;

    const photoFile = document.getElementById("photo").files[0];

    // Keep photos small so browser storage does not fill up quickly
    if (photoFile && photoFile.size > 1024 * 1024) {
        alert("Please choose a photo smaller than 1 MB.");
        return;
    }

    function saveCapsule(photoData) {

        const capsule = {
            name: name,
            message: message,
            openDate: openDate,
            photo: photoData
        };

        let capsules = [];

        try {
            capsules = JSON.parse(
                localStorage.getItem("myTimeCapsules") || "[]"
            );

            if (!Array.isArray(capsules)) {
                capsules = [];
            }
        } catch (error) {
            capsules = [];
        }

        // Keep your previously saved capsule
        const oldCapsule = localStorage.getItem("myTimeCapsule");

        if (capsules.length === 0 && oldCapsule) {
            try {
                const previous = JSON.parse(oldCapsule);
                if (previous) capsules.push(previous);
            } catch (error) {
                console.log("Old capsule could not be loaded.");
            }
        }

        capsules.push(capsule);

        try {
            localStorage.setItem(
                "myTimeCapsules",
                JSON.stringify(capsules)
            );

            document.getElementById("result").textContent =
                "Your Time Capsule has been saved successfully, " + name + "!";

        } catch (error) {
            alert("Storage is full. Please use a smaller photo.");
        }
    }

    // Read the selected photo
    if (photoFile) {
        const reader = new FileReader();

        reader.onload = function() {
            saveCapsule(reader.result);
        };

        reader.onerror = function() {
            alert("Photo could not be loaded. Please try again.");
        };

        reader.readAsDataURL(photoFile);

    } else {
        saveCapsule("");
    }

});
