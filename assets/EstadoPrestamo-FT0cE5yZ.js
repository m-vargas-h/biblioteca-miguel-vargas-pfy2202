import{f as e,l as t,t as n}from"./jsx-runtime-CxDyQoZb.js";import{A as r,C as i,D as a,E as o,F as s,I as c,M as l,N as u,O as d,P as f,S as p,T as m,_ as h,b as g,g as _,h as v,k as ee,v as te,w as ne,x as re,y as ie}from"./index-Y0VcsYWR.js";var y=e(t(),1);function b(e){let t=y.useContext(f()),n=e||t.client;return s(!!n,30),n}var x=1,S,C={};function w(e){return e in C&&(delete C[e],!0)}var T={setImmediate:function(e){var t=x++;return C[t]=!0,S||=Promise.resolve(),S.then(function(){return w(t)&&e()}),t},clearImmediate:function(e){w(e)}},ae=T.setImmediate,oe=T.clearImmediate,E={setImmediate:function(){var e=[...arguments];return(E.delegate?.setImmediate||ae).apply(void 0,r([],ee(e)))},clearImmediate:function(e){return(E.delegate?.clearImmediate||oe)(e)},delegate:void 0},se=function(e){d(t,e);function t(t,n){var r=e.call(this,t,n)||this;return r.scheduler=t,r.work=n,r}return t.prototype.requestAsyncId=function(t,n,r){return r===void 0&&(r=0),r!==null&&r>0?e.prototype.requestAsyncId.call(this,t,n,r):(t.actions.push(this),t._scheduled||=E.setImmediate(t.flush.bind(t,void 0)))},t.prototype.recycleAsyncId=function(t,n,r){if(r===void 0&&(r=0),r==null?this.delay>0:r>0)return e.prototype.recycleAsyncId.call(this,t,n,r);var i=t.actions;n!=null&&i[i.length-1]?.id!==n&&(E.clearImmediate(n),t._scheduled===n&&(t._scheduled=void 0))},t}(o),ce=new(function(e){d(t,e);function t(){return e!==null&&e.apply(this,arguments)||this}return t.prototype.flush=function(e){this._active=!0;var t=this._scheduled;this._scheduled=void 0;var n=this.actions,r;e||=n.shift();do if(r=e.execute(e.state,e.delay))break;while((e=n[0])&&e.id===t&&n.shift());if(this._active=!1,r){for(;(e=n[0])&&e.id===t&&n.shift();)e.unsubscribe();throw r}},t}(m))(se),le=typeof c(()=>window.document.createElement)==`function`,D=new Map,O=new Map,k=!0,A=!1;function j(e){return e.replace(/[\s,]+/g,` `).trim()}function M(e){return j(e.source.body.substring(e.start,e.end))}function N(e){var t=new Set,n=[];return e.definitions.forEach(function(e){if(e.kind===`FragmentDefinition`){var r=e.name.value,i=M(e.loc),a=O.get(r);a&&!a.has(i)?k&&console.warn(`Warning: fragment with name `+r+` already exists.
graphql-tag enforces all fragment names across your application to be unique; read more about
this in the docs: http://dev.apollodata.com/core/fragments.html#unique-names`):a||O.set(r,a=new Set),a.add(i),t.has(i)||(t.add(i),n.push(e))}else n.push(e)}),a(a({},e),{definitions:n})}function P(e){var t=new Set(e.definitions);t.forEach(function(e){e.loc&&delete e.loc,Object.keys(e).forEach(function(n){var r=e[n];r&&typeof r==`object`&&t.add(r)})});var n=e.loc;return n&&(delete n.startToken,delete n.endToken),e}function F(e){var t=j(e);if(!D.has(t)){var n=l(e,{experimentalFragmentVariables:A,allowLegacyFragmentVariables:A,experimentalFragmentArguments:A});if(!n||n.kind!==`Document`)throw Error(`Not a valid GraphQL document.`);D.set(t,P(N(n)))}return D.get(t)}function I(e){var t=[...arguments].slice(1);typeof e==`string`&&(e=[e]);var n=e[0];return t.forEach(function(t,r){t&&t.kind===`Document`?n+=t.loc.source.body:n+=t,n+=e[r+1]}),F(n)}function L(){D.clear(),O.clear()}function R(){k=!1}function z(){A=!0}function B(){A=!1}var V={gql:I,resetCaches:L,disableFragmentWarnings:R,enableExperimentalFragmentVariables:z,disableExperimentalFragmentVariables:B};(function(e){e.gql=V.gql,e.resetCaches=V.resetCaches,e.disableFragmentWarnings=V.disableFragmentWarnings,e.enableExperimentalFragmentVariables=V.enableExperimentalFragmentVariables,e.disableExperimentalFragmentVariables=V.disableExperimentalFragmentVariables})(I||={}),I.default=I;function H(e,t){let n=y.useRef(void 0);return n.current&&u(n.current.deps,t)||(n.current={value:e(),deps:t}),n.current.value}var U=Symbol.for(`apollo.skipToken`),W=Symbol.for(`apollo.hook.wrappers`);function ue(e,t,n){let r=[n.queryManager,e.startsWith(`use`)?y.useContext(f()):void 0],i=t;for(let t of r){let n=t?.[W]?.[e];n&&(i=n(i))}return i}var de=y.useSyncExternalStore,fe=c(()=>navigator.product)==`ReactNative`,pe=c(()=>navigator.userAgent.indexOf(`jsdom`)>=0)||!1,me=(le||fe)&&!pe,he=de||((e,t,n)=>{let r=t(),[{inst:i},a]=y.useState({inst:{value:r,getSnapshot:t}});return me?y.useLayoutEffect(()=>{Object.assign(i,{value:r,getSnapshot:t}),G(i)&&a({inst:i})},[e,r,t]):Object.assign(i,{value:r,getSnapshot:t}),y.useEffect(()=>(G(i)&&a({inst:i}),e(function(){G(i)&&a({inst:i})})),[e]),r});function G({value:e,getSnapshot:t}){try{return e!==t()}catch{return!0}}var K=Symbol(),q=function(e,...[t]){"use no memo";return ue(`useQuery`,ge,b(typeof t==`object`?t.client:void 0))(e,t)};function ge(e,t={}){let n=b(typeof t==`object`?t.client:void 0),{ssr:r}=typeof t==`object`?t:{},i=_e(e,t,n.defaultOptions.watchQuery);function a(t){let r=n.watchQuery(i);return{client:n,query:e,observable:r,resultData:{current:r.getCurrentResult(),previousData:t?.resultData.current.data,variables:r.variables}}}let[o,s]=y.useState(a);(n!==o.client||e!==o.query)&&s(o=a(o));let{observable:c,resultData:l}=o;ve(i,c),be(l,c,i);let u=ye(c,l,r),d=y.useMemo(()=>({refetch:c.refetch.bind(c),fetchMore:c.fetchMore.bind(c),updateQuery:c.updateQuery.bind(c),startPolling:c.startPolling.bind(c),stopPolling:c.stopPolling.bind(c),subscribeToMore:c.subscribeToMore.bind(c)}),[c]),f=l.previousData;return y.useMemo(()=>{let{partial:e,...t}=u;return{...t,client:n,observable:c,variables:c.variables,previousData:f,...d}},[u,n,c,f,d])}var J=Symbol();function _e(e,t,n){return H(()=>{if(t===U){let t={...p(n,{query:e,fetchPolicy:`standby`}),[re]:!0};return t[J]=!0,t}let r=p(n,{...t,query:e});return t.skip&&(r.initialFetchPolicy=t.initialFetchPolicy||t.fetchPolicy,r.fetchPolicy=`standby`),r},[e,t,n])}function ve(e,t){"use no memo";e.fetchPolicy||=t.options.initialFetchPolicy}function ye(e,t,n){"use no memo";let r=e.options.fetchPolicy;return he(y.useCallback(n=>{let r=e.pipe(ne(ce)).subscribe(r=>{let i=t.current;u(i,r)&&u(t.variables,e.variables)||(t.variables=e.variables,i.data&&!u(i.data,r.data)&&(t.previousData=i.data),t.current=r,n())});return()=>{setTimeout(()=>r.unsubscribe())}},[e,t]),()=>t.current,()=>r!==`standby`&&n===!1||r===`no-cache`?q.ssrDisabledResult:t.current)}function be(e,t,n){"use no memo";if(t[K]&&!u(t[K],n)){t[K][J]&&!n.initialFetchPolicy&&(n.initialFetchPolicy=n.fetchPolicy),xe(t[K],n)?t.reobserve(n):t.applyOptions(n);let r=t.getCurrentResult();u(r.data,e.current.data)||(e.previousData=e.current.data||e.previousData),e.current=r,e.variables=t.variables}t[K]=n}function xe(e,t){return e.query!==t.query||!u(e.variables,t.variables)||e.fetchPolicy!==t.fetchPolicy&&(t.fetchPolicy===`standby`||e.fetchPolicy===`standby`)}q.ssrDisabledResult=i({loading:!0,data:void 0,dataState:`empty`,error:void 0,networkStatus:h.loading,partial:!0});var Y=I`
    fragment CamposPrestamo on Prestamo {
        id
        fechaPrestamo
        fechaDevolucion
        devuelto
    }
`,Se=I`
    ${Y}
    query ObtenerUsuarios {
        usuarios {
            id
            nombre
            correo
            prestamos {
                ...CamposPrestamo
                libro { isbn titulo autor }
            }
        }
    }
`,Ce=I`
    ${Y}
    query ObtenerUsuario($id: ID!) {
        usuario(id: $id) {
            id
            nombre
            correo
            prestamos {
                ...CamposPrestamo
                libro { isbn titulo autor }
            }
        }
    }
`,X=I`
    ${Y}
    query ObtenerPrestamosLibro($isbn: ID!) {
        prestamosActivos(isbn: $isbn) {
            ...CamposPrestamo
            usuario { id nombre correo }
        }
    }
`,we=I`
    ${Y}
    query ObtenerPrestamosActivos {
        prestamosActivos {
            ...CamposPrestamo
            libro { isbn }
            usuario { id nombre correo }
        }
    }
`;function Te(e){if(g.is(e)){let[t]=e.errors,n=t?.extensions?.code===`NOT_FOUND`?`noEncontrado`:`desconocido`;return new v(n,t?.message??`La consulta GraphQL no pudo completarse.`)}return ie.is(e)?e.statusCode<400?new v(`formatoInvalido`,`La respuesta GraphQL no tiene la estructura esperada.`,e.statusCode):_(e.statusCode,null):te.is(e)?new v(`formatoInvalido`,`La respuesta del servidor no es un JSON válido.`):e?.name===`TimeoutError`?new v(`tiempoAgotado`,`La respuesta superó el tiempo de espera.`):e?.name===`TypeError`?new v(`red`,`No se pudo conectar con el servidor.`):new v(`desconocido`,e?.message??`Ocurrió un error inesperado.`)}function Ee(e,{variables:t,campo:n,validar:r}){let{data:i,loading:a,error:o,refetch:s}=q(e,{variables:t,notifyOnNetworkStatusChange:!0}),c={datos:null,cargando:!1,actualizando:!1,error:null,desdeRespaldo:!1,recargar:(0,y.useCallback)(()=>{s().catch(()=>{})},[s])},l=i?.[n],u=r(l);return o?{...c,error:Te(o)}:a?{...c,datos:u?l:null,cargando:!u,actualizando:u}:u?{...c,datos:l}:{...c,error:new v(`formatoInvalido`,`Los datos recibidos no tienen la estructura esperada.`)}}var Z=e=>String(e).padStart(2,`0`);function Q(e=new Date){return`${e.getFullYear()}-${Z(e.getMonth()+1)}-${Z(e.getDate())}`}function $({devuelto:e,fechaDevolucion:t},n=Q()){return e?`devuelto`:t<n?`atrasado`:`vigente`}function De(e,t=Q()){let n={vigente:0,atrasado:0,devuelto:0};return e.forEach(e=>{n[$(e,t)]++}),n}function Oe(e){return e.reduce((e,t)=>{let{isbn:n}=t.libro;return e[n]=[...e[n]??[],t],e},{})}var ke=n(),Ae={vigente:{texto:`Vigente`,clases:`bg-marca-100 text-marca-800`},atrasado:{texto:`Atrasado`,clases:`bg-red-100 text-red-800`},devuelto:{texto:`Devuelto`,clases:`bg-gray-100 text-gray-700`}};function je({prestamo:e}){let{texto:t,clases:n}=Ae[$(e)];return(0,ke.jsx)(`span`,{className:`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${n}`,children:t})}export{we as a,Se as c,Ee as i,Oe as n,X as o,De as r,Ce as s,je as t};