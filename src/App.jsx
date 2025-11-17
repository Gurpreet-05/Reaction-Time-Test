import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";
import { count, time } from "./atoms/atoms";
import { useEffect } from "react";
import icon from "./assets/icon.svg";
export default function App(){
  return (
      <RecoilRoot>
        <Hero></Hero>
      </RecoilRoot>
  );
}
function Hero(){
  const cnt=useRecoilValue(count);
  if(cnt===0){
    return <Default></Default>
  }
  else if(cnt===1){
    return <Red></Red>
  }
  else if(cnt==5){
    return <Soon></Soon>
  }
  else{
    return <Green></Green>
  }
}

function Default(){
  const setCount=useSetRecoilState(count);
  return <div className="bg-gray-400 flex flex-col justify-center items-center h-screen font-sans lg:gap-10 gap-3" onClick={()=>setCount(1)}>
    <img src={icon} alt="" className="h-20" />
    <div className="text-3xl lg:text-6xl sm:text-4xl font-bold">Reaction-Time-Test</div>
    <div className="text-xs lg:text-4xl sm:text-2xl">Click as fast as you can when red screen turns green</div>
    <div className="text-xs lg:text-4xl sm:text-2xl">Click anywhere to start</div>
  </div>
}

function Red(){
  const setTime=useSetRecoilState(time);
  const setCount=useSetRecoilState(count);
  useEffect(()=>{
    const x=1000+(Math.random()*3000);
    const id=setTimeout(() => {
      setCount(2);
      setTime(Date.now());
    }, x);
    return ()=>clearTimeout(id);
  },[])
  function wrong(){
    setCount(5);
  }
  return <div className="bg-red-500 flex flex-col justify-center items-center h-screen lg:gap-5 gap-2" onClick={wrong}>
    <div className="text-6xl">...</div>
    <div className="text-6xl">Wait for it</div>
  </div>
}

function Soon(){
  const setCount=useSetRecoilState(count);
  return <div className="bg-blue-500 flex flex-col justify-center items-center h-screen lg:gap-5 gap-1.5" onClick={()=>setCount(0)}>
    <div className="text-4xl sm:text-6xl">Too Soon!</div>
    <div className="text-sm lg:text-6xl sm:text-4xl">Click anywhere to test again</div>
  </div>
}

function Green() {
  const setTime=useSetRecoilState(time);
  const t=useRecoilValue(time);
  const setCount=useSetRecoilState(count);
  const cnt=useRecoilValue(count);
  function calcTime(){
    setTime(t=>Date.now()-t);
    setCount(3);
  }
  if(cnt===2){
    return <div className="bg-green-500 flex flex-col justify-center items-center h-screen" onClick={calcTime}>
      <div className="text-4xl sm:text-6xl">Click</div>
    </div>
  }
  else if(cnt===3){
    return <div className="bg-green-500 flex flex-col justify-center items-center h-screen lg:gap-5 gap-1.5" onClick={()=>setCount(0)}>
      <div className="text-4xl sm:text-6xl">{t} ms</div>
      <div className="text-sm lg:text-6xl sm:text-4xl">Click anywhere to test again</div>
    </div>
  }
}