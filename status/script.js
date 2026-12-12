async function pingServerNoCors(url, timeoutMs = 3000) {
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

try {
	// An opaque response means the server replied, even if we can't read the body
	await fetch(url, {
		mode: 'no-cors',
		cache: 'no-store',
		signal: controller.signal
	});
    
	clearTimeout(timeoutId);
	return true; 

} catch (error) {
	return false;
	}
}

//Usage
pingServerNoCors('http://192.168.2.165')
.then(isConnected => {
	if(isConnected) {
		document.getElementById("network-status").textContent = "Reachable"
		document.getElementById("network-status").style.color = "green";
	}else{
		document.getElementById("network-status").textContent = "Unreachable"
		document.getElementById("network-status").style.color = "red";
	}
});
