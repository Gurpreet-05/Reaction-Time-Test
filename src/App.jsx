import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";
import { count, time } from "./atoms/atoms";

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
  else{
    return <Green></Green>
  }
}

function Default(){
  const setCount=useSetRecoilState(count);
  return <div className="bg-gray-400 flex flex-col justify-center items-center text-6xl h-screen" onClick={()=>setCount(1)}>
    <div>Reaction-Time-Test</div>
    <div>Click anywhere to start</div>
  </div>
}

function Red(){
  let x=Math.random();
  const setTime=useSetRecoilState(time);
  const setCount=useSetRecoilState(count);
  setTimeout(() => {
    setCount(2);
    setTime(Date.now());
  }, x*25000);
  return <div className="bg-red-500 flex flex-col justify-center items-center text-6xl h-screen">
    <div>Click as soon as screen turns green</div>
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
    return <div className="bg-green-500 flex flex-col justify-center items-center text-6xl h-screen" onClick={calcTime}>
      <div>Click</div>
    </div>
  }
  else if(cnt===3){
    return <div className="bg-green-500 flex flex-col justify-center items-center text-6xl h-screen" onClick={()=>setCount(0)}>
      <div>{t} ms</div>
      <div>Click anywhere to test again</div>
    </div>
  }
}
