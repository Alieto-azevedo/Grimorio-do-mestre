import React from 'react';
const P=(cls,Tag='div')=>({children,className,id})=><Tag id={id} className={((cls||'')+' '+(className||'')).trim()||undefined}>{children}</Tag>;
export const IonRippleEffect=()=>null, IonIcon=()=>null;
export const IonList=P('ilist'),IonItem=P('iitem'),IonLabel=P(''),IonItemDivider=P('idiv');
export const useIonAlert=()=>[()=>{}];
