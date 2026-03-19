import { useEffect, useRef, useState } from "react";

export default function VideoInterface() {
    const videoRef = useRef<any>(undefined);

    const [mediaStream, setMediaStream] = useState<MediaStream>();

    const [videoTrack, setVideoTrack] = useState<MediaStreamTrack | null>(null);
    const [audioTrack, setAudioTrack] = useState<MediaStreamTrack | null>(null);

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
            } catch (error: any) {
                if ("NotAllowedError" in error) {
                    console.log("permission denied");
                }else{
                    console.log("error getting media devices");
                }
            }
            
        })();
    },[])

    return (
        <div>
            <video 
                src={undefined} 
                ref={videoRef}
                className="w-48 h-48 border border-blue-600"
            ></video>
            <div>
                <label htmlFor="videoTrack">Video</label>
                <select>
                {
                    mediaStream?.getVideoTracks().map((track)=>{
                        return <option>{track.label}</option>
                    })
                }
            </select>
            </div>
            <div>
                <label htmlFor="audioTrack">Audio</label>
                <select>
                {
                    mediaStream?.getAudioTracks().map((track)=>{
                        return <option>{track.label}</option>
                    })
                }
            </select>
            </div>
        </div>
    )
}