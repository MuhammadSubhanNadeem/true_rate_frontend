export async function getDeviceDetails() {
    // User agent string
    const userAgent = navigator.userAgent;

    // Detect a simple label
    let label = "Unknown Device";
    if (/Windows/i.test(userAgent)) label = "Chrome on Windows";
    if (/Macintosh/i.test(userAgent)) label = "Browser on macOS";
    if (/Android/i.test(userAgent)) label = "Browser on Android";
    if (/iPhone|iPad/i.test(userAgent)) label = "Browser on iOS";

    // Get public IP using a free IP service
    const ipData = await fetch("https://api.ipify.org?format=json")
        .then(res => res.json())
        .catch(() => ({ ip: "Unavailable" }));
    console.log(ipData);
    return {
        label: label,
        user_agent: userAgent,
        ip_address: ipData.ip
    };
}

// Example usage:
getClientData().then(console.log);