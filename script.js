function downloadVideo() {
    let url = document.getElementById("url").value;
    document.getElementById("status").innerText = "Downloading...";

    fetch(`/download?url=${encodeURIComponent(url)}`)
        .then(res => {
            if (res.status === 404) {
                document.getElementById("status").innerText = "Error: Invalid link";
                return;
            }
            return res.blob();
        })
        .then(blob => {
            if (!blob) return;

            let a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "video.mp4";
            a.click();

            document.getElementById("status").innerText = "Download completed!";
        })
        .catch(() => {
            document.getElementById("status").innerText = "Something went wrong!";
        });
}
