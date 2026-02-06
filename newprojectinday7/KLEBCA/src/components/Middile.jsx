// import React from 'react'



//  const Middile = function YouTubeVideo() {
//   return (
//     <div>
//     <div style={{ position: "relative", paddingBottom: "50.25%", height: "0" }}>
//       <iframe
//         src="https://www.youtube.com/embed/BUrwsXLgfOs?autoplay=1&mute=1"
//         title="youtube video"
//         style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           width: "100%",
//           height: "100%",
//         }}
//         frameBorder="0"
//         allow="autoplay; encrypted-media"
//         allowFullScreen
//       />
      
//     </div>

   

//     </div>
//   );
// };

// export default Middile;







import React from 'react'

const Middile = () => {
  return (
    <div style={{ marginBottom: 0, padding: 0 ,backgroundColor:"black",height:"120vh"}} className='something'>
      <iframe
        src="https://www.youtube.com/embed/BUrwsXLgfOs?autoplay=1&mute=1"
        title="youtube video"
        style={{
          width: "100%",
          height: "100vh",
          border: "none",
          display: "block"
        }}
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
      <h1>hello</h1>
    </div>
  )
}

export default Middile
