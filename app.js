const videoCardContainer = document.querySelector('.video-container');
let api_key = "AIzaSyBuNVXXr09sC60K925Tu_ZqStZK4IKZVOE";
let video_http = "https://WWW.googleapis.com/youtube/v3/videos";
let channel_http ="https://WWW.googleapis.com/youtube/v3/channels"
fetch(video_http + new URLSearchParams({
    key:api_key,
    part:'snipet',
    chart:'mostPopular',
    maxResult: 100,
    regionCode: 'IN'
}))
.then(res => res.json())
.then(data => {
    //console.log(data);
    data.items.forEach(item => {
        getChannelIcon =(item);
    })
})
.catch(err => console.log(err));

const getChannelIcon = (data) =>{
  fetch(channel_http + new URLSearchParams({
    key:api_key,
    part:'snippet',
    id:video_data.snippet.channelId
  }))
  .then(res => res.json())
  .then(data =>{
    video_data.channelThumbnail = dat.items[0].snippet.thumbnails.default.url;
    makeVideoCard(video_data);
  })
}

const makeVideoCard = (data) => {
    videoCardContainer.innerHTML += `
    <div class="video" onclick="location.href = 'https://youtube.com/watch?v=${data.id}'">
        <img src="${data.snippet.thumbnails.high.url}" class="thumbnail" alt="">
        <div class="content">
            <img src="${data.channelThumbnail}" class="channel-icon" alt="">
            <div class="info">
                <h4 class="title">${data.snippet.tittle}</h4>
                <p class="channel-name"${data.snippet.channelTittle}></p>
            </div>
        </div>
        </div>
    `;
}