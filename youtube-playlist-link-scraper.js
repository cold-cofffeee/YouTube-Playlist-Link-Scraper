// youtube-playlist-link-scraper.js
(async function() {
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function autoScrollToLoadAllVideos() {
        const scrollContainer = document.querySelector('ytd-playlist-video-list-renderer');
        let lastHeight = 0;
        let sameHeightCount = 0;

        while (sameHeightCount < 10) {
            scrollContainer.scrollTo(0, scrollContainer.scrollHeight);
            await sleep(500);

            let newHeight = scrollContainer.scrollHeight;
            if (newHeight === lastHeight) {
                sameHeightCount++;
            } else {
                sameHeightCount = 0;
                lastHeight = newHeight;
            }
        }
    }

    function getUniqueVideoLinks() {
        const links = Array.from(document.querySelectorAll('a.ytd-playlist-video-renderer'))
            .map(a => a.href)
            .filter(href => href.includes('watch') && href.includes('list='))
            .map(link => link.split('&')[0]);

        return [...new Set(links)];
    }

    function downloadTextFile(filename, text) {
        const blob = new Blob([text], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
    }

    console.log("⏳ Scrolling to load all videos...");
    await autoScrollToLoadAllVideos();
    console.log("✅ All videos loaded.");

    const links = getUniqueVideoLinks();
    console.log(`🎥 Found ${links.length} unique video links.`);

    downloadTextFile('youtube_playlist_links.txt', links.join('\n'));
    console.log("💾 Download started: youtube_playlist_links.txt");
})();
