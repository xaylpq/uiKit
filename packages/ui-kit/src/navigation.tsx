import {useEffect,useRef,type HTMLAttributes} from 'react';

/** A tab strip with roving focus. The caller owns selection and panel routing. */
export function LiquidTabs({className='',children,...props}:HTMLAttributes<HTMLDivElement>){
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const list=root.current;
    if(!list)return;
    const sync=()=>{
      const buttons=list.querySelectorAll<HTMLButtonElement>(':scope > button[role="tab"]');
      buttons.forEach(button=>{
        const current=button.getAttribute('aria-selected')==='true';
        button.tabIndex=current?0:-1;
        if(current&&list.scrollWidth>list.clientWidth){
          list.scrollLeft=button.offsetLeft-(list.clientWidth-button.offsetWidth)/2;
        }
      });
    };
    sync();
    const observer=new ResizeObserver(sync);
    observer.observe(list);
    return ()=>observer.disconnect();
  },[children]);
  return <div ref={root} {...props} className={'dk-liquid-nav dk-liquid-tabs '+className} role="tablist"
    onKeyDown={event=>{
      props.onKeyDown?.(event);
      if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey)return;
      const buttons=Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(':scope > button[role="tab"]:not(:disabled)'));
      const i=buttons.indexOf(event.target as HTMLButtonElement);
      if(i<0)return;
      const n=buttons.length;
      const dest:Record<string,number>={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1};
      if(!Object.hasOwn(dest,event.key))return;
      event.preventDefault();
      const target=buttons[dest[event.key]];
      target.focus();
      target.click();
      // A router may replace the whole tab list on navigation.
      const label=event.currentTarget.getAttribute('aria-label');
      requestAnimationFrame(()=>{
        if(target.isConnected||document.activeElement!==document.body)return;
        const next=Array.from(document.querySelectorAll<HTMLElement>('.dk-liquid-tabs')).find(el=>el.getAttribute('aria-label')===label);
        next?.querySelector<HTMLButtonElement>('[aria-selected=true]')?.focus({preventScroll:true});
      });
    }}>{children}</div>
}
