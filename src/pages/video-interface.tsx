import { useEffect, useRef, useState } from "react";

export default function VideoInterface() {
    const videoRef = useRef<any>(undefined);

    const [mediaStream, setMediaStream] = useState<MediaStream>();

    const [videoTrack, setVideoTrack] = useState<MediaStreamTrack | null>(null);
    const [audioTrack, setAudioTrack] = useState<MediaStreamTrack | null>(null);

    console.log("Tracks", videoTrack, audioTrack);
    

    const constraints = {
        'video':true,
        'audio':true
    }

    const openMediaDevices = async (constraints: any): Promise<MediaStream> => {
        return await navigator.mediaDevices.getUserMedia(constraints);
    }

    useEffect(()=>{
        (async () => {
            try {
                const stream = await openMediaDevices(constraints);
                setMediaStream(() => (stream));
                console.log(stream.getTracks());
                videoRef.current.srcObject = stream;
            } catch (error: any) {
                if ("NotAllowedError" in error) {
                    console.log("permission denied");
                }else{
                    console.log("error getting media devices");
                }
            }
            
        })();
    },[])

    useEffect(()=>{
        console.log("track changed");
        // videoRef.current.src = videoTrack.        
        
    }, [videoTrack])

    return (
        <div>
            <video 
                src={undefined} 
                ref={videoRef}
                className="w-48 h-48 border border-blue-600"
                controls={false}
                autoPlay
                playsInline
            ></video>
            <div>
                <label htmlFor="videoTrack">Video</label>
                <select>
                <option>
                    Select Video
                </option>
                {
                    mediaStream?.getVideoTracks().map((track)=>
                        <option key={track.id} onClick={()=> setVideoTrack(track)}>
                            {track.label}
                        </option>
                    )
                }
            </select>
            </div>
            <div>
                <label htmlFor="audioTrack">Audio</label>
                <select>
                <option>
                    Select Audio
                </option>
                {
                    mediaStream?.getAudioTracks().map((track)=>
                        <option key={track.id} onClick={()=> setAudioTrack(track)}>
                            {track.label}
                        </option>
                    )
                }
            </select>
            </div>
        </div>
    )
}