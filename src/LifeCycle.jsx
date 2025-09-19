import { useState, useEffect } from 'react';

const LifeCycle = () => {
    const [mount, setMount] = useState(0);
    const [name, setName] = useState('');
    //1. 딱한번만 실행해
    //useEffect(() => { 실행문 }, [])
    //2. 리랜더시 매번 실행해
    //useEffect(( 실행문 )=>{})
    //3.값이 바뀔때 실행해
    //useEffect(( 실행문 )=>{}, [값])
    useEffect(() => {
        setMount(mount + 1);
        setName(name)
        console.log('딱 한번 실행 끝');
    }, [])

    useEffect(() => {
        setName(name);
        console.log('리렌더???');
    })

    useEffect(() => {
        setName(name);
        console.log('name변수 바뀔때마다');
        
    }, [name])

    return (
        <>
            <h1>Mount:{mount}</h1>
            <p><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></p>
            <h3>Name:{name}</h3>
        </>
    );
};
export default LifeCycle;
