const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chinese-simplified-600-42TkvgLh.css","assets/chinese-simplified-400-BFfPBQw6.css","assets/chinese-simplified-500-Bptr4lCr.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Xd="modulepreload",qd=function(n){return"/wuhan-vista/"+n},rc={},ft=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=o(e.map(c=>{if(c=qd(c),c in rc)return;rc[c]=!0;const h=c.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${f}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":Xd,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((u,p)=>{d.addEventListener("load",u),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Yd=JSON.parse('[{"n":1,"name":"江汉关大楼","addr":"沿江大道129号","dist":"江汉区·沿江外滩南端","level":"全国重点文保","status":"full","path":"stories/yanjiang/01-jianghanguan.md","addr_src":"https://wlj.wuhan.gov.cn/zfxxgk/fdzdgknr/jgjj/zsdw/202008/t20200827_1437247.shtml"},{"n":2,"name":"汉口日清洋行大楼","addr":"沿江大道131号","dist":"江岸区·沿江外滩","level":"市级","status":"full","path":"stories/yanjiang/07-riqing-yanghang.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":3,"name":"汉口花旗银行大楼","addr":"青岛路1号（沿江大道142号）","dist":"江岸区·沿江外滩","level":"国家级（近代建筑群）","status":"full","path":"stories/yanjiang/03-citibank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":4,"name":"汉口汇丰银行旧址","addr":"沿江大道143号","dist":"江岸区·沿江外滩","level":"国家级（近代建筑群）","status":"full","path":"stories/yanjiang/02-huifeng-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":5,"name":"横滨正金银行旧址","addr":"沿江大道144号","dist":"江岸区·沿江外滩","level":"国家级（近代建筑群）","status":"full","path":"stories/yanjiang/04-yokohama-specie-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":6,"name":"亚细亚火油公司汉口分公司旧址","addr":"天津路1号（沿江大道148号）","dist":"江岸区·沿江外滩","level":"省级","status":"full","path":"stories/yanjiang/11-asiatic-petroleum.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":7,"name":"汉口新泰大楼","addr":"沿江大道150号","dist":"江岸区·沿江外滩","level":"国家级（近代建筑群）","status":"full","path":"stories/yanjiang/05-xintai-building.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":8,"name":"汉口华俄道胜银行旧址（宋庆龄汉口旧居）","addr":"沿江大道162号","dist":"江岸区·沿江外滩","level":"国家级（近代建筑群）","status":"full","path":"stories/yanjiang/06-russo-chinese-bank-song.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":9,"name":"汉口美国领事馆旧址","addr":"车站路1号（沿江大道170号）","dist":"江岸区·沿江外滩","level":"省级","status":"full","path":"stories/yanjiang/12-us-consulate.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":10,"name":"东方汇理银行汉口支行旧址","addr":"沿江大道171号","dist":"江岸区·沿江外滩","level":"市级","status":"full","path":"stories/yanjiang/09-banque-indochine.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":11,"name":"立兴洋行相关建筑（办公室与仓库）","addr":"沿江大道183号","dist":"江岸区·沿江外滩北段","level":"市级","status":"full","path":"stories/yanjiang/13-lixing-yanghang.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":12,"name":"汉口德国领事馆旧址","addr":"沿江大道188号","dist":"江岸区·沿江外滩北段","level":"国家级（近代建筑群）","status":"full","path":"stories/yanjiang/08-german-consulate.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":13,"name":"汉口美最时洋行大楼","addr":"一元路2号","dist":"江岸区·一元路近江","level":"市级","status":"full","path":"stories/yanjiang/10-melchers.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":14,"name":"汉口国民政府外交部旧址","addr":"一元路5号","dist":"江岸区·一元路","level":"省级","status":"full","path":"stories/other-jiangan/03-waijiaobu.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":15,"name":"武汉防汛纪念碑","addr":"汉口江滩内","dist":"江岸区·江滩","level":"省级","status":"full","path":"stories/yanjiang/14-flood-monument.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":16,"name":"中国实业银行大楼旧址","addr":"江汉路22号","dist":"江岸/江汉交界·江汉路","level":"省级","status":"full","path":"stories/jianghan-road/02-china-industrial-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":17,"name":"上海银行汉口分行旧址","addr":"江汉路60号","dist":"江岸区·江汉路","level":"省级","status":"full","path":"stories/jianghan-road/03-shanghai-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":18,"name":"中国银行汉口分行旧址","addr":"中山大道593号","dist":"江岸区·中山大道","level":"省级","status":"full","path":"stories/jianghan-road/04-bank-of-china.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":19,"name":"武汉国民政府旧址（汉口南洋大楼）","addr":"中山大道708号","dist":"江汉区·中山大道","level":"全国重点文保","status":"full","path":"stories/jianghan-road/01-nanyang-building.md","addr_src":"https://wlj.wuhan.gov.cn/zfxxgk/fdzdgknr/jgjj/zsdw/202008/t20200827_1437247.shtml"},{"n":20,"name":"汉口华商总会旧址","addr":"江汉二路157号","dist":"江岸区·江汉二路","level":"市级","status":"full","path":"stories/jianghan-road/05-huashang-zonghui.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":21,"name":"汉口盐业银行大楼","addr":"中山大道988号","dist":"江岸区·中山大道","level":"省级","status":"full","path":"stories/jianghan-road/06-yan-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":22,"name":"汉口西门子洋行旧址","addr":"中山大道1044号","dist":"江岸区·中山大道","level":"市级","status":"full","path":"stories/jianghan-road/07-siemens.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":23,"name":"汉口商业银行大楼","addr":"南京路64号","dist":"江岸区·南京路","level":"省级","status":"full","path":"stories/jianghan-road/08-commercial-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":24,"name":"向警予故居","addr":"三德里27号","dist":"江岸区·三德里（中山大道北侧里分）","level":"市级","status":"full","path":"stories/other-jiangan/04-xiang-jingyu.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":25,"name":"刘少奇在武汉的旧居","addr":"尚德里1-2号","dist":"江岸区·尚德里（友益街一带）","level":"市级","status":"full","path":"stories/other-jiangan/05-liu-shaoqi.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":26,"name":"汉口中华全国总工会旧址","addr":"友益街16号","dist":"江岸区·友益街","level":"国家级","status":"full","path":"stories/other-jiangan/06-quanguo-zonggonghui.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":27,"name":"源泰洋行旧址（原俄国巡捕房）","addr":"黎黄陂路8号","dist":"江岸区·黎黄陂路","level":"省级","status":"full","path":"stories/lihuangpi-poyang/07-yuantai.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":28,"name":"汉口美国海军青年会旧址","addr":"黎黄陂路10号","dist":"江岸区·黎黄陂路","level":"省级","status":"full","path":"stories/lihuangpi-poyang/06-navy-ymca.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":29,"name":"巴公房子","addr":"鄱阳街、洞庭街、兰陵路三街交汇围合之处","dist":"江岸区·俄租界核心","level":"省级","status":"full","path":"stories/lihuangpi-poyang/01-bagong.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":30,"name":"俄商新泰茶厂水塔","addr":"兰陵路7-5号","dist":"江岸区·兰陵路","level":"省级","status":"full","path":"stories/lihuangpi-poyang/10-xintai-tea-tower.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":31,"name":"湖北共进会旧址","addr":"兰陵路楚善里28号","dist":"江岸区·兰陵路楚善里","level":"省级","status":"full","path":"stories/other-jiangan/15-gongjinhui.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":32,"name":"顺丰茶栈旧址","addr":"洞庭街62—64号","dist":"江岸区·洞庭街","level":"省级","status":"full","path":"stories/lihuangpi-poyang/08-shunfeng-tea.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":33,"name":"詹天佑故居","addr":"洞庭街65号","dist":"江岸区·洞庭街","level":"国家级","status":"full","path":"stories/lihuangpi-poyang/03-zhan-tianyou.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":34,"name":"汉口赞育药房","addr":"洞庭街105号","dist":"江岸区·洞庭街","level":"省级","status":"full","path":"stories/lihuangpi-poyang/14-zanyu-pharmacy.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":35,"name":"汉口麦加利银行大楼","addr":"青岛路9号附近（洞庭街41号）","dist":"江岸区·青岛路/洞庭街","level":"省级","status":"full","path":"stories/lihuangpi-poyang/11-chartered-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":36,"name":"保安洋行旧址","addr":"青岛路8号（青岛路洞庭街路口）","dist":"江岸区·青岛路","level":"市级","status":"full","path":"stories/lihuangpi-poyang/12-baonan.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":37,"name":"平和打包厂旧址","addr":"青岛路10号-12号（青岛路鄱阳街路口）","dist":"江岸区·青岛路","level":"市级","status":"full","path":"stories/lihuangpi-poyang/13-pinghe-packing.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":38,"name":"汉口英商电灯公司旧址","addr":"合作路22号（鄱阳街合作路口）","dist":"江岸区·合作路","level":"国家级（近代建筑群）","status":"full","path":"stories/lihuangpi-poyang/15-electric-company.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":39,"name":"汉口电话局旧址","addr":"合作路51号","dist":"江岸区·合作路","level":"省级","status":"full","path":"stories/lihuangpi-poyang/16-telephone-bureau.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":40,"name":"景明大楼","addr":"鄱阳街43号","dist":"江岸区·鄱阳街","level":"国家级（近代建筑群）","status":"full","path":"stories/lihuangpi-poyang/05-jingming.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":41,"name":"汉口东正教堂","addr":"鄱阳街38号","dist":"江岸区·鄱阳街","level":"省级","status":"full","path":"stories/lihuangpi-poyang/04-orthodox-church.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":42,"name":"史沫特莱旧居（鲁兹故居）","addr":"鄱阳街32号","dist":"江岸区·鄱阳街","level":"省级","status":"full","path":"stories/lihuangpi-poyang/09-smedley-roots.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":43,"name":"八七会议会址","addr":"鄱阳街139号","dist":"江岸区·鄱阳街","level":"国家级","status":"full","path":"stories/lihuangpi-poyang/02-87-meeting.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":44,"name":"汉口上海路天主堂","addr":"上海路1号","dist":"江岸区·上海路","level":"省级","status":"full","path":"stories/other-jiangan/07-shanghai-lu-church.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":45,"name":"中共中央长江局机关旧址","addr":"珞珈山街12号","dist":"江岸区·珞珈山街","level":"市级","status":"full","path":"stories/lihuangpi-poyang/17-changjiang-bureau.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":46,"name":"珞珈山街住宅区","addr":"珞珈山街1—46号","dist":"江岸区·珞珈山街","level":"市级","status":"full","path":"stories/lihuangpi-poyang/18-luojiashan-housing.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":47,"name":"汉口交通银行旧址","addr":"胜利街2号","dist":"江岸区·胜利街南端","level":"省级","status":"full","path":"stories/other-jiangan/16-communications-bank.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":48,"name":"英文楚报馆旧址","addr":"胜利街99号（胜利街北京路口）/胜利街77号","dist":"江岸区·胜利街","level":"省级","status":"full","path":"stories/other-jiangan/17-central-china-post.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":49,"name":"中共中央领导人汉口住地旧址","addr":"天津路22号（天津路胜利街路口）","dist":"江岸区·天津路","level":"国家级","status":"full","path":"stories/other-jiangan/08-leaders-residence.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":50,"name":"唐生智公馆旧址","addr":"胜利街163号","dist":"江岸区·胜利街","level":"省级","status":"full","path":"stories/other-jiangan/09-tang-shengzhi.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":51,"name":"武汉中共中央机关旧址","addr":"胜利街163号","dist":"江岸区·胜利街","level":"国家级","status":"full","path":"stories/other-jiangan/10-ccp-central-1927.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":52,"name":"汉口平汉铁路局旧址","addr":"胜利街174号","dist":"江岸区·胜利街","level":"省级","status":"full","path":"stories/other-jiangan/18-pinghan-railway.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":53,"name":"德明饭店","addr":"胜利街245号","dist":"江岸区·胜利街（原法租界）","level":"省级","status":"full","path":"stories/other-jiangan/01-deming-hotel.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":54,"name":"汉口新四军军部旧址","addr":"胜利街332号（公开材料亦见332–352号；原大和街26号）","dist":"江岸区·胜利街","level":"国家级","status":"full","path":"stories/other-jiangan/11-new-fourth-army.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":55,"name":"八路军武汉办事处旧址","addr":"长春街57号（原中街89号）","dist":"江岸区·长春街","level":"国家级","status":"full","path":"stories/other-jiangan/12-eighth-route-army.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":56,"name":"大智门火车站候车厅","addr":"京汉街（公开介绍亦作京汉大道1232号，京汉大道与车站路交汇处）","dist":"江岸区·大智门","level":"国家级","status":"full","path":"stories/other-jiangan/02-dazhimen-station.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":57,"name":"汉口中共中央宣传部旧址","addr":"辅义里","dist":"江岸区·辅义里","level":"国家级","status":"full","path":"stories/other-jiangan/19-ccp-propaganda.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":58,"name":"武汉卫戍司令部军法处旧址","addr":"铭新街8号","dist":"江岸区·铭新街","level":"市级","status":"full","path":"stories/other-jiangan/20-military-court.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":59,"name":"汉口《民国日报》社旧址","addr":"泰宁街2号","dist":"江岸区·泰宁街","level":"市级","status":"full","path":"stories/other-jiangan/21-minguo-daily.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":60,"name":"汉口英商和利冰厂旧址","addr":"岳飞街44号","dist":"江岸区·岳飞街","level":"省级","status":"full","path":"stories/other-jiangan/22-heli-ice.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":61,"name":"林祥谦烈士就义处和林祥谦塑像","addr":"名录：沿江商务区内；公开材料亦指江岸站老站房（扶轮路一带）与塑像现址","dist":"江岸区·江岸车站一带","level":"市级","status":"full","path":"stories/other-jiangan/13-lin-xiangqian.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":62,"name":"京汉铁路总工会旧址","addr":"解放大道2185号","dist":"江岸区·解放大道","level":"国家级","status":"full","path":"stories/other-jiangan/14-jinghan-union.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":63,"name":"二七烈士纪念碑","addr":"二七铁路文化宫内","dist":"江岸区·二七","level":"省级","status":"full","path":"stories/other-jiangan/23-erqi-monument.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":64,"name":"辛亥首义烈士公墓（两处之一·江岸）","addr":"球场路2号（另一处在硚口区利济北路）","dist":"江岸区·球场路","level":"省级","status":"full","path":"stories/other-jiangan/24-xinhai-cemetery-jiangan.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":65,"name":"西商赛马场俱乐部旧址","addr":"解放公园路","dist":"江岸区·解放公园路","level":"省级","status":"full","path":"stories/other-jiangan/25-race-club.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":66,"name":"苏联空军志愿队烈士墓","addr":"解放公园内","dist":"江岸区·解放公园","level":"国家级","status":"full","path":"stories/other-jiangan/26-soviet-airmen.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":67,"name":"国共汉口会议旧址（杨森公馆）","addr":"惠济路39号","dist":"江岸区·惠济路","level":"省级","status":"full","path":"stories/other-jiangan/27-yang-sen.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":68,"name":"中南局招待所旧址","addr":"惠济路38号","dist":"江岸区·惠济路","level":"省级","status":"full","path":"stories/other-jiangan/28-zhongnan-guesthouse.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":69,"name":"武汉剧院","addr":"解放大道1102号","dist":"江岸区·解放大道","level":"市级","status":"full","path":"stories/other-jiangan/29-wuhan-theater.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":70,"name":"古德寺","addr":"工农兵路24号","dist":"江岸区·工农兵路","level":"国家级","status":"full","path":"stories/other-jiangan/30-guode-temple.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":71,"name":"汉口碉堡群","addr":"头道街、张公堤等地（金惠公馆旁等）","dist":"江岸区·张公堤一线","level":"市级","status":"full","path":"stories/other-jiangan/31-bunkers.md","addr_src":"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{"n":72,"name":"武昌起义军政府旧址","addr":"武珞路1号首义广场北侧","dist":"武昌区·首义","level":"全国重点文保","status":"full","path":"stories/wuchang/02-wuchang-uprising-gov.md","addr_src":"https://www.wuchang.gov.cn/xxgk/znlj/fdzdgknr/gysyjs/whty_1/202412/t20241224_2507663.html"},{"n":73,"name":"国民政府军事委员会政治部第三厅旧址","addr":"昙华林117号","dist":"武昌区·昙华林","level":"省级","status":"full","path":"stories/wuchang/03-third-hall.md","addr_src":"https://www.wuchang.gov.cn/xxgk/znlj/fdzdgknr/gysyjs/whty_1/202412/t20241224_2507663.html"},{"n":74,"name":"文华大学旧址","addr":"湖北中医药大学昙华林校区","dist":"武昌区·昙华林","level":"市级","status":"full","path":"stories/wuchang/04-boone-university.md","addr_src":"https://www.wuhan.gov.cn/zwgk/xxgk/zfwj/szfwj/202312/P020231212611162314228.pdf"},{"n":75,"name":"翟雅各健身所旧址","addr":"湖北中医药大学昙华林校区","dist":"武昌区·昙华林","level":"市级","status":"full","path":"stories/wuchang/05-jackson-gym.md","addr_src":"https://www.wuhan.gov.cn/zwgk/xxgk/zfwj/szfwj/202312/P020231212611162314228.pdf"},{"n":76,"name":"基督教崇真堂","addr":"戈甲营44号","dist":"武昌区·戈甲营/昙华林一带","level":"优秀历史建筑（第二批）","status":"full","path":"stories/wuchang/06-chongzhen-church.md","addr_src":"https://zh.wikisource.org/wiki/%E6%AD%A6%E6%B1%89%E5%B8%82%E4%BA%BA%E6%B0%91%E6%94%BF%E5%BA%9C%E5%85%B3%E4%BA%8E%E5%85%AC%E5%B8%83%E6%88%91%E5%B8%82%E7%AC%AC%E4%BA%8C%E6%89%B9%E4%BC%98%E7%A7%80%E5%8E%86%E5%8F%B2%E5%BB%BA%E7%AD%91%E7%9B%AE%E5%BD%95%E7%9A%84%E9%80%9A%E5%91%8A"},{"n":77,"name":"瑞典教区旧址等昙华林教会节点","addr":"昙华林92–108号等","dist":"武昌区·昙华林","level":"优秀历史建筑（第二批）","status":"full","path":"stories/wuchang/07-swedish-mission.md","addr_src":"https://zh.wikisource.org/wiki/%E6%AD%A6%E6%B1%89%E5%B8%82%E4%BA%BA%E6%B0%91%E6%94%BF%E5%BA%9C%E5%85%B3%E4%BA%8E%E5%85%AC%E5%B8%83%E6%88%91%E5%B8%82%E7%AC%AC%E4%BA%8C%E6%89%B9%E4%BC%98%E7%A7%80%E5%8E%86%E5%8F%B2%E5%BB%BA%E7%AD%91%E7%9B%AE%E5%BD%95%E7%9A%84%E9%80%9A%E5%91%8A"},{"n":78,"name":"武汉大学早期建筑（群）","addr":"珞珈山路16号武汉大学内","dist":"武昌区·珞珈山","level":"全国重点文保","status":"full","path":"stories/wuchang/01-whu-early-architecture.md","addr_src":"https://www.wuchang.gov.cn/xxgk/znlj/fdzdgknr/gysyjs/whty_1/202412/t20241224_2507663.html"},{"n":79,"name":"汉阳铁厂矿砂码头旧址","addr":"洗马长街北段江边","dist":"汉阳区·晴川江边","level":"市级","status":"full","path":"stories/hanyang/01-hanyang-ore-wharf.md","addr_src":"https://www.wuhan.gov.cn/zwgk/xxgk/zfgb/202306/P020230627599373630990.pdf"},{"n":80,"name":"汉阳天主教堂","addr":"显正街163号","dist":"汉阳区·显正街","level":"优秀历史建筑（第三批）","status":"full","path":"stories/hanyang/02-hanyang-catholic.md","addr_src":"https://zh.wikisource.org/wiki/%E6%AD%A6%E6%B1%89%E5%B8%82%E4%BA%BA%E6%B0%91%E6%94%BF%E5%BA%9C%E5%85%B3%E4%BA%8E%E5%85%AC%E5%B8%83%E6%88%91%E5%B8%82%E7%AC%AC%E4%B8%89%E6%89%B9%E4%BC%98%E7%A7%80%E5%8E%86%E5%8F%B2%E5%BB%BA%E7%AD%91%E4%BF%9D%E6%8A%A4%E7%9B%AE%E5%BD%95%E7%9A%84%E9%80%9A%E5%91%8A"}]'),lr=[{id:"customs",name:"江汉关大楼",pin:"江汉关",aliases:["江汉关博物馆"],district:"江汉区",address:"沿江大道与江汉路交汇处（江汉关博物馆：沿江大道129号）",heritage:"全国重点文物保护单位（第五批，2001年）",era:"1924年",typology:"海关建筑",listNote:"江汉区 · 全国重点文物保护单位",caption:"1924年落成的海关大楼，正门朝东，主楼四层，中部设钟楼。2001年列入第五批全国重点文物保护单位，现为江汉关博物馆。",story:null,sources:[{title:"武汉市文化和旅游局 · 江汉关博物馆",url:"https://wlj.wuhan.gov.cn/zfxxgk/fdzdgknr/jgjj/zsdw/202008/t20200827_1437247.shtml"},{title:"湖北省文化和旅游厅 · 全国重点文物保护单位名录",url:"http://wlt.hubei.gov.cn/bsfw/bmcxfw/wwbhdwml/202309/t20230928_4871978.shtml"},{title:"OpenStreetMap way 128400530",url:"https://www.openstreetmap.org/way/128400530"}],parts:["customs"],kind:"customs",crown:17.5},{id:"industrial-bank",name:"中国实业银行大楼旧址",pin:"实业银行",aliases:["中国实业银行"],district:"江岸区",address:"江汉路22号",heritage:"湖北省文物保护单位（2014年）",era:"1935年",typology:"银行建筑",listNote:"江岸区 · 湖北省文物保护单位",caption:"江岸区文物名录所载时代为1935年，地点为江汉路22号。",story:null,sources:[{title:"OpenStreetMap way 1289238581",url:"https://www.openstreetmap.org/way/1289238581"}],parts:["industrial-bank"],kind:"bank",crown:16},{id:"yokohama",name:"汉口横滨正金银行大楼",pin:"横滨正金",aliases:[],district:"江岸区",address:"沿江大道与南京路交汇处",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2006年）",era:"1921年重建",typology:"银行建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"现存大楼为1921年重建的四层西洋式银行建筑，位于沿江大道与南京路交汇处。2006年作为「汉口近代建筑群」列入全国重点文物保护单位。湖北省文物局记载地址为沿江大道129号（南京路2号）。",story:null,sources:[{title:"湖北省文物局 · 汉口近代建筑群（存档）",url:"https://web.archive.org/web/20190122094751/http://www.hbwwj.com.cn/News/Details/six?nid=1522"},{title:"OpenStreetMap way 1094546679",url:"https://www.openstreetmap.org/way/1094546679"}],parts:["yokohama"],kind:"bank",crown:16.5},{id:"shanghai-bank",name:"上海银行汉口分行旧址",pin:"上海银行",aliases:["上海银行"],district:"江岸区",address:"江汉路60号",heritage:"湖北省文物保护单位（2014年）",era:"1920年",typology:"银行建筑",listNote:"江岸区 · 湖北省文物保护单位",caption:"江岸区文物名录所载时代为1920年，地点为江汉路60号。",story:null,sources:[{title:"OpenStreetMap way 1323368292",url:"https://www.openstreetmap.org/way/1323368292"}],parts:["shanghai-bank"],kind:"bank",crown:15},{id:"citibank",name:"汉口花旗银行大楼",pin:"花旗银行",aliases:[],district:"江岸区",address:"青岛路1号（沿江大道142号）",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2019年）",era:"1921年",typology:"银行建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"江岸区文物名录所载时代为1921年，地点为青岛路1号（沿江大道142号）。2019年列入全国重点文物保护单位「汉口近代建筑群」。",story:null,sources:[{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{title:"OpenStreetMap way 767972189",url:"https://www.openstreetmap.org/way/767972189"}],parts:["citibank"],kind:"bank",crown:19},{id:"hsbc",name:"汉口汇丰银行大楼",pin:"汇丰银行",aliases:[],district:"江岸区",address:"沿江大道143–144号，青岛路2号",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2006年）",era:"1913–1920年",typology:"银行建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"1913年至1920年建成的四层古典式银行大楼。湖北省文物局记其平面呈平行四边形，占地与面积见该局简介。2006年列入全国重点文物保护单位，现由光大银行使用。",story:null,sources:[{title:"湖北省文物局 · 汉口近代建筑群（存档）",url:"https://web.archive.org/web/20190122094751/http://www.hbwwj.com.cn/News/Details/six?nid=1522"},{title:"OpenStreetMap way 767972188",url:"https://www.openstreetmap.org/way/767972188"}],parts:["hsbc"],kind:"bank",crown:18},{id:"jingming",name:"汉口景明大楼",pin:"景明大楼",aliases:[],district:"江岸区",address:"鄱阳街43号（青岛路口）",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2019年）",era:"1917年（名录所载）",typology:"洋行建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"位于鄱阳街与青岛路交汇处。江岸区文物名录所载时代为1917年、地点为鄱阳街43号，2019年列入全国重点文物保护单位「汉口近代建筑群」。",story:null,sources:[{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{title:"OpenStreetMap way 1092815752",url:"https://www.openstreetmap.org/way/1092815752"}],parts:["jingming"],kind:"slab",crown:25},{id:"church",name:"汉口东正教堂",pin:"东正教堂",aliases:["阿列克桑德聂夫堂"],district:"江岸区",address:"鄱阳街与天津路交界处（名录：鄱阳街38号）",heritage:"湖北省文物保护单位（2014年）",era:"1892–1895年（名录所载）",typology:"教堂",listNote:"江岸区 · 湖北省文物保护单位",caption:"汉口现存的俄国东正教堂，砖石小堂，正门面向鄱阳街。江岸区文物名录所载时代为1892–1895年，地点为鄱阳街38号，2014年列入湖北省文物保护单位。",story:null,sources:[{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{title:"OpenStreetMap way 1031631415",url:"https://www.openstreetmap.org/way/1031631415"}],parts:["church"],kind:"church",crown:7.6},{id:"xintai",name:"汉口新泰大楼",pin:"新泰大楼",aliases:[],district:"江岸区",address:"沿江大道150号",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2019年）",era:"1874年（名录所载）",typology:"洋行建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"江岸区文物名录所载时代为1874年，地点为沿江大道150号。2019年列入全国重点文物保护单位「汉口近代建筑群」。",story:null,sources:[{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{title:"OpenStreetMap way 1091893008",url:"https://www.openstreetmap.org/way/1091893008"}],parts:["xintai"],kind:"block",crown:12.5},{id:"electric",name:"汉口英商电灯公司旧址",pin:"电灯公司",aliases:[],district:"江岸区",address:"合作路22号（鄱阳街合作路口）",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2019年）",era:"1905年",typology:"电业建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"江岸区文物名录所载时代为1905年，地点为合作路22号，鄱阳街与合作路交汇处。2019年列入全国重点文物保护单位「汉口近代建筑群」。",story:null,sources:[{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{title:"OpenStreetMap way 1092815751",url:"https://www.openstreetmap.org/way/1092815751"}],parts:["electric"],kind:"block",crown:11},{id:"zhan",name:"詹天佑故居",pin:"詹天佑故居",aliases:["詹天佑故居博物馆"],district:"江岸区",address:"洞庭街65号",heritage:"全国重点文物保护单位（第五批，2001年）",era:"1912–1919年",typology:"住宅",listNote:"江岸区 · 全国重点文物保护单位",caption:"詹天佑主持修建汉粤川铁路期间居住于此，直至1919年去世。江岸区文物名录与江汉关博物馆均记地址为洞庭街65号。2001年列入全国重点文物保护单位。",story:null,sources:[{title:"武汉市文化和旅游局 · 詹天佑故居博物馆",url:"https://wlj.wuhan.gov.cn/zfxxgk/fdzdgknr/jgjj/zsdw/202008/t20200827_1437247.shtml"},{title:"OpenStreetMap way 767972192",url:"https://www.openstreetmap.org/way/767972192"}],parts:["zhan"],kind:"villa",crown:7.2},{id:"navy-ymca",name:"汉口美国海军青年会旧址",pin:"海军青年会",aliases:["美国海军青年会","武汉基督教青年会"],district:"江岸区",address:"黎黄陂路10号",heritage:"湖北省文物保护单位（2008年）",era:"1913年",typology:"社团建筑",listNote:"江岸区 · 湖北省文物保护单位",caption:"江岸区文物名录所载时代为1913年，地点为黎黄陂路10号。",story:null,sources:[{title:"OpenStreetMap way 1096143703",url:"https://www.openstreetmap.org/way/1096143703"}],parts:["navy-ymca"],kind:"block",crown:14},{id:"bagong",name:"巴公房子",pin:"巴公房子",aliases:[],district:"江岸区",address:"鄱阳街、洞庭街与兰陵路交汇围合处",heritage:"湖北省文物保护单位（2021年）",era:"1910年",typology:"公寓",listNote:"江岸区 · 湖北省文物保护单位",caption:"1910年建成的红砖公寓，平面呈三角形，有「大巴公」「小巴公」之称，地处鄱阳街、洞庭街与兰陵路交汇处，毗邻黎黄陂路。2021年列入湖北省文物保护单位。",story:null,sources:[{title:"武汉市人民政府门户网站 · 巴公房子修缮报道",url:"https://www.wuhan.gov.cn/sy/whyw/202205/t20220525_1976737.shtml"},{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"}],parts:["bagong-large","bagong-small"],kind:"bagong",crown:15.2},{id:"august7",name:"八七会议会址",pin:"八七会址",aliases:["八七会议会址纪念馆"],district:"江岸区",address:"鄱阳街139号",heritage:"全国重点文物保护单位（第二批，1982年）",era:"1927年",typology:"纪念建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"1927年8月7日，中共中央在此召开紧急会议。会址为三层西式楼房，原是英商公寓「怡和新房」的一部分。1982年列入全国重点文物保护单位，现为纪念馆。",story:null,sources:[{title:"武汉市文化和旅游局 · 八七会议会址纪念馆",url:"https://wlj.wuhan.gov.cn/zfxxgk/fdzdgknr/jgjj/zsdw/202008/t20200827_1437249.shtml"},{title:"武汉市人民政府门户网站 · 会址建筑记述",url:"https://www.wuhan.gov.cn/sy/whyw/202210/t20221006_2052277.shtml"}],parts:["august7"],kind:"house",crown:11},{id:"russo",name:"汉口华俄道胜银行旧址",pin:"华俄道胜",aliases:["宋庆龄汉口旧居"],district:"江岸区",address:"沿江大道162号（黎黄陂路拐角）",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2019年）",era:null,typology:"银行建筑",listNote:"江岸区 · 全国重点文物保护单位",caption:"位于沿江大道与黎黄陂路交汇处。江岸区文物名录记为沿江大道162号，附注「原宋庆龄汉口旧居」，时代栏为1927年。2019年列入全国重点文物保护单位「汉口近代建筑群」。",story:null,sources:[{title:"江岸区文化和旅游局 · 文物保护单位名录",url:"https://www.jiangan.gov.cn/jaxxw/zfxxgk/fdzdgk/shgysy_41394/ggwhtyly/ggwhtyfw/202312/t20231215_2320835.shtml"},{title:"OpenStreetMap way 1091893007",url:"https://www.openstreetmap.org/way/1091893007"}],parts:["russo"],kind:"bank",crown:15.5},{id:"watertower",name:"汉口水塔",pin:"汉口水塔",aliases:[],district:"江汉区",address:"中山大道与前进五路交汇处",heritage:"全国重点文物保护单位 · 汉口近代建筑群（2006年）",era:"1909年",typology:"水塔",listNote:"江汉区 · 全国重点文物保护单位",caption:"1909年建成。湖北省文物局记载主体六层、顶部有塔楼，总高41.32米，位于江汉区中山大道与前进五路交汇处。2006年列入全国重点文物保护单位。",story:null,sources:[{title:"湖北省文物局 · 汉口近代建筑群（存档）",url:"https://web.archive.org/web/20190122094751/http://www.hbwwj.com.cn/News/Details/six?nid=1522"},{title:"OpenStreetMap way 1033208646",url:"https://www.openstreetmap.org/way/1033208646"}],parts:["watertower"],kind:"tower",crown:41.32},{id:"nanyang",name:"武汉国民政府旧址（汉口南洋大楼）",pin:"南洋大楼",aliases:["南洋大楼","武汉国民政府旧址"],district:"江汉区",address:"中山大道708号",heritage:"全国重点文物保护单位",era:"1921年",typology:"办公建筑",listNote:"江汉区 · 全国重点文物保护单位",caption:"中山大道708号。讲解见内容全书。",story:null,sources:[{title:"OpenStreetMap way 128479563",url:"https://www.openstreetmap.org/way/128479563"}],parts:["nanyang"],kind:"slab",crown:20},{id:"deming",name:"德明饭店",pin:"德明饭店",aliases:["江汉饭店"],district:"江岸区",address:"胜利街245号",heritage:"湖北省文物保护单位",era:"1914年",typology:"旅馆",listNote:"江岸区 · 湖北省文物保护单位",caption:"胜利街245号。讲解见内容全书。",story:null,sources:[{title:"OpenStreetMap way 1092815749",url:"https://www.openstreetmap.org/way/1092815749"}],parts:["deming"],kind:"slab",crown:18},{id:"dazhimen",name:"大智门火车站候车厅",pin:"大智门",aliases:["大智门火车站"],district:"江岸区",address:"京汉街",heritage:"全国重点文物保护单位",era:"1903年",typology:"铁路站房",listNote:"江岸区 · 全国重点文物保护单位",caption:"京汉街候车厅。讲解见内容全书。",story:null,sources:[{title:"OpenStreetMap way 1289238582",url:"https://www.openstreetmap.org/way/1289238582"}],parts:["dazhimen"],kind:"station",crown:12}];function jd(n){return lr.find(t=>t.id===n)}function $d(n){const t=n.trim().match(/^\*\*(.+?)\*\*\s*$/);return t?t[1].trim():null}function Zd(n){const t=[];let e=[],i=[];const s=()=>{const o=e.join("").trim();o&&t.push({type:"p",text:o}),e=[]},r=()=>{i.length&&t.push({type:"ul",items:i}),i=[]};for(const o of n){const a=o.trim();if(!a){s(),r();continue}if(a.startsWith("- ")){s(),i.push(a.slice(2).trim());continue}r(),e.push(a)}return s(),r(),t}function Kd(n){const t=n.match(/https?:\/\/[^\s)>\]]+/g)??[],e=new Set,i=[];for(const s of t){const r=s.replace(/[，。、]+$/,"");e.has(r)||(e.add(r),i.push({url:r,title:Jd(r)}))}return i}function Jd(n){try{const t=new URL(n),i=t.pathname.split("/").filter(Boolean).slice(-2).join("/");return i?`${t.hostname}/${i}`:t.hostname}catch{return n}}function Qd(n,t){const e=t.replace(/\r\n/g,`
`).split(`
`);let i=n;const s=[];let r=null;for(const a of e){if(a.startsWith("# ")){i=a.slice(2).trim();continue}const l=$d(a);if(l){r={title:l,lines:[]},s.push(r);continue}r&&r.lines.push(a)}const o={file:n,title:i,lead:"",facts:[],story:[],asides:[],nearby:"",sources:[]};for(const a of s){const l=a.title.replace(/（.*?）/g,"").trim(),c=Zd(a.lines);l.startsWith("一句开头")?o.lead=c.filter(h=>h.type==="p").map(h=>h.text??"").join(""):l.includes("地点")?o.facts=c.flatMap(h=>h.type==="ul"?h.items??[]:h.text?[h.text]:[]):l==="故事"?o.story=c:l.startsWith("附近还可看")?o.nearby=c.map(h=>h.type==="p"?h.text??"":(h.items??[]).join("、")).filter(Boolean).join(""):l==="来源"?o.sources=Kd(a.lines.join(`
`)):c.length&&o.asides.push({title:a.title,blocks:c,caution:/传闻|口径|史实说明|待考|待补|务必区分|国外史料|名人故事/.test(a.title)})}return o}const oc=Object.assign({"../../content/stories/hanyang/01-hanyang-ore-wharf.md":()=>ft(()=>import("./01-hanyang-ore-wharf-na7YLFOt.js"),[]).then(n=>n.default),"../../content/stories/hanyang/02-hanyang-catholic.md":()=>ft(()=>import("./02-hanyang-catholic-D0NCA2Hj.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/01-nanyang-building.md":()=>ft(()=>import("./01-nanyang-building-Cn9V3XmQ.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/02-china-industrial-bank.md":()=>ft(()=>import("./02-china-industrial-bank-CBDYSfxS.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/03-shanghai-bank.md":()=>ft(()=>import("./03-shanghai-bank-DCNZP3fn.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/04-bank-of-china.md":()=>ft(()=>import("./04-bank-of-china-b9UYx6Hi.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/05-huashang-zonghui.md":()=>ft(()=>import("./05-huashang-zonghui-JyAeNnzn.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/06-yan-bank.md":()=>ft(()=>import("./06-yan-bank-BW09-WcO.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/07-siemens.md":()=>ft(()=>import("./07-siemens-CTEeKeil.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/08-commercial-bank.md":()=>ft(()=>import("./08-commercial-bank-Dg1KwUPO.js"),[]).then(n=>n.default),"../../content/stories/jianghan-road/09-hankou-water-tower.md":()=>ft(()=>import("./09-hankou-water-tower-nLrAJzao.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/01-bagong.md":()=>ft(()=>import("./01-bagong-CMOuD5_c.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/02-87-meeting.md":()=>ft(()=>import("./02-87-meeting-CP3pLjcr.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/03-zhan-tianyou.md":()=>ft(()=>import("./03-zhan-tianyou-BgeWT3oG.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/04-orthodox-church.md":()=>ft(()=>import("./04-orthodox-church-3pzj_VmS.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/05-jingming.md":()=>ft(()=>import("./05-jingming-CMCA0SQV.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/06-navy-ymca.md":()=>ft(()=>import("./06-navy-ymca-COhePj01.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/07-yuantai.md":()=>ft(()=>import("./07-yuantai-mmOnIOFo.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/08-shunfeng-tea.md":()=>ft(()=>import("./08-shunfeng-tea-SaH3uvYL.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/09-smedley-roots.md":()=>ft(()=>import("./09-smedley-roots-Bpj70xro.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/10-xintai-tea-tower.md":()=>ft(()=>import("./10-xintai-tea-tower-tVW6CpO1.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/11-chartered-bank.md":()=>ft(()=>import("./11-chartered-bank-DMc_QTP9.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/12-baonan.md":()=>ft(()=>import("./12-baonan-DPcDmain.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/13-pinghe-packing.md":()=>ft(()=>import("./13-pinghe-packing-mdv3Fpud.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/14-zanyu-pharmacy.md":()=>ft(()=>import("./14-zanyu-pharmacy-CTilnTk6.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/15-electric-company.md":()=>ft(()=>import("./15-electric-company-B6cK-F0r.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/16-telephone-bureau.md":()=>ft(()=>import("./16-telephone-bureau-DRsPVtZG.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/17-changjiang-bureau.md":()=>ft(()=>import("./17-changjiang-bureau-B-ypdhFH.js"),[]).then(n=>n.default),"../../content/stories/lihuangpi-poyang/18-luojiashan-housing.md":()=>ft(()=>import("./18-luojiashan-housing-CwIJ6V2T.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/01-deming-hotel.md":()=>ft(()=>import("./01-deming-hotel-q-48wUjY.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/02-dazhimen-station.md":()=>ft(()=>import("./02-dazhimen-station-QOwW8mHv.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/03-waijiaobu.md":()=>ft(()=>import("./03-waijiaobu-BRmnL-_H.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/04-xiang-jingyu.md":()=>ft(()=>import("./04-xiang-jingyu-CETtrFYe.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/05-liu-shaoqi.md":()=>ft(()=>import("./05-liu-shaoqi-DIdJ4wnQ.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/06-quanguo-zonggonghui.md":()=>ft(()=>import("./06-quanguo-zonggonghui-s_GvpUJ-.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/07-shanghai-lu-church.md":()=>ft(()=>import("./07-shanghai-lu-church-Bwlv-tws.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/08-leaders-residence.md":()=>ft(()=>import("./08-leaders-residence-BMhGVl0i.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/09-tang-shengzhi.md":()=>ft(()=>import("./09-tang-shengzhi-BZlGv9mO.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/10-ccp-central-1927.md":()=>ft(()=>import("./10-ccp-central-1927-52Ib0CEz.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/11-new-fourth-army.md":()=>ft(()=>import("./11-new-fourth-army-DYQDZZEv.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/12-eighth-route-army.md":()=>ft(()=>import("./12-eighth-route-army-BC9FArwg.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/13-lin-xiangqian.md":()=>ft(()=>import("./13-lin-xiangqian-j8AKYu46.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/14-jinghan-union.md":()=>ft(()=>import("./14-jinghan-union-DZtlqR9k.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/15-gongjinhui.md":()=>ft(()=>import("./15-gongjinhui-DlcUxstt.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/16-communications-bank.md":()=>ft(()=>import("./16-communications-bank-BA98qAz5.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/17-central-china-post.md":()=>ft(()=>import("./17-central-china-post-C8Z-BhIx.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/18-pinghan-railway.md":()=>ft(()=>import("./18-pinghan-railway-DIXLrOtd.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/19-ccp-propaganda.md":()=>ft(()=>import("./19-ccp-propaganda-_eHWe6E3.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/20-military-court.md":()=>ft(()=>import("./20-military-court-Yzadlg5k.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/21-minguo-daily.md":()=>ft(()=>import("./21-minguo-daily-BvDrJWxX.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/22-heli-ice.md":()=>ft(()=>import("./22-heli-ice-BxfSLr3g.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/23-erqi-monument.md":()=>ft(()=>import("./23-erqi-monument-C1cbbVL4.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/24-xinhai-cemetery-jiangan.md":()=>ft(()=>import("./24-xinhai-cemetery-jiangan-k1y_AH2M.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/25-race-club.md":()=>ft(()=>import("./25-race-club-BWxaNAoz.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/26-soviet-airmen.md":()=>ft(()=>import("./26-soviet-airmen-BZ2_mbQ_.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/27-yang-sen.md":()=>ft(()=>import("./27-yang-sen-BJnsfGfA.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/28-zhongnan-guesthouse.md":()=>ft(()=>import("./28-zhongnan-guesthouse-B0hXHqdZ.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/29-wuhan-theater.md":()=>ft(()=>import("./29-wuhan-theater-KgYZBbpE.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/30-guode-temple.md":()=>ft(()=>import("./30-guode-temple-BqlIWqJB.js"),[]).then(n=>n.default),"../../content/stories/other-jiangan/31-bunkers.md":()=>ft(()=>import("./31-bunkers-D_-pJiC7.js"),[]).then(n=>n.default),"../../content/stories/short-cards-jiangan.md":()=>ft(()=>import("./short-cards-jiangan-xPS1P9Mr.js"),[]).then(n=>n.default),"../../content/stories/short-cards-remaining.md":()=>ft(()=>import("./short-cards-remaining-BMEdkJy9.js"),[]).then(n=>n.default),"../../content/stories/short-cards-wuchang-hanyang.md":()=>ft(()=>import("./short-cards-wuchang-hanyang-CwgoeUVn.js"),[]).then(n=>n.default),"../../content/stories/wuchang/01-whu-early-architecture.md":()=>ft(()=>import("./01-whu-early-architecture-0_cR2GNp.js"),[]).then(n=>n.default),"../../content/stories/wuchang/02-wuchang-uprising-gov.md":()=>ft(()=>import("./02-wuchang-uprising-gov-DcIUCzqH.js"),[]).then(n=>n.default),"../../content/stories/wuchang/03-third-hall.md":()=>ft(()=>import("./03-third-hall-B0Wrj55y.js"),[]).then(n=>n.default),"../../content/stories/wuchang/04-boone-university.md":()=>ft(()=>import("./04-boone-university-Dqq_FgzP.js"),[]).then(n=>n.default),"../../content/stories/wuchang/05-jackson-gym.md":()=>ft(()=>import("./05-jackson-gym-CFXuS2vd.js"),[]).then(n=>n.default),"../../content/stories/wuchang/06-chongzhen-church.md":()=>ft(()=>import("./06-chongzhen-church-Dkr9hRy7.js"),[]).then(n=>n.default),"../../content/stories/wuchang/07-swedish-mission.md":()=>ft(()=>import("./07-swedish-mission-B5-esg-4.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/01-jianghanguan.md":()=>ft(()=>import("./01-jianghanguan-GYRtGm4s.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/02-huifeng-bank.md":()=>ft(()=>import("./02-huifeng-bank-CnrpKhfZ.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/03-citibank.md":()=>ft(()=>import("./03-citibank-2ZCuuuWd.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/04-yokohama-specie-bank.md":()=>ft(()=>import("./04-yokohama-specie-bank-u-2e6LjH.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/05-xintai-building.md":()=>ft(()=>import("./05-xintai-building-DK_NfhOQ.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/06-russo-chinese-bank-song.md":()=>ft(()=>import("./06-russo-chinese-bank-song-Bq60MAIq.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/07-riqing-yanghang.md":()=>ft(()=>import("./07-riqing-yanghang-CGl8Y2bB.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/08-german-consulate.md":()=>ft(()=>import("./08-german-consulate-D8-LsJF7.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/09-banque-indochine.md":()=>ft(()=>import("./09-banque-indochine-CEDEtZWM.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/10-melchers.md":()=>ft(()=>import("./10-melchers-WNhbbM4e.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/11-asiatic-petroleum.md":()=>ft(()=>import("./11-asiatic-petroleum-Dj6Mqqj9.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/12-us-consulate.md":()=>ft(()=>import("./12-us-consulate-mbF-Arbn.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/13-lixing-yanghang.md":()=>ft(()=>import("./13-lixing-yanghang-BvGnDlBu.js"),[]).then(n=>n.default),"../../content/stories/yanjiang/14-flood-monument.md":()=>ft(()=>import("./14-flood-monument-LuP4nHiF.js"),[]).then(n=>n.default)}),tf="jianghan-road/09-hankou-water-tower.md";function ef(n){return n.replace(/^stories\//,"")}const nf=[["俄商新泰茶厂水塔",""],["汉口新泰大楼","xintai"],["汉口水塔","watertower"],["江汉关","customs"],["汇丰","hsbc"],["花旗","citibank"],["横滨正金","yokohama"],["华俄道胜","russo"],["中国实业银行","industrial-bank"],["上海银行","shanghai-bank"],["景明","jingming"],["东正教","church"],["英商电灯","electric"],["詹天佑","zhan"],["海军青年会","navy-ymca"],["巴公房子","bagong"],["八七会议","august7"],["南洋","nanyang"],["源泰","yuantai"],["顺丰茶栈","shunfeng"],["德明饭店","deming"],["大智门","dazhimen"]];function sf(n){for(const[t,e]of nf)if(n.includes(t))return e||null;return null}function rf(n){return[n.name,n.pin,...n.aliases].filter(t=>t.length>=2)}function ac(n,t,e,i,s,r,o){const a=sf(e),l=a?lr.find(h=>h.id===a):void 0,c=!!(l&&l.parts.length>0);return{id:c&&l?l.id:n,name:e,pin:(l==null?void 0:l.pin)??e.replace(/（.*?）/g,"").slice(0,8),aliases:(l==null?void 0:l.aliases)??[],district:r.split("·")[0]??"",address:s,heritage:o,listNote:`${t} · ${o}`,inScene:c,group:c?"scene":"essay",file:i,essay:null,card:null,caption:""}}const lc=new Map;function of(n){const t=`/stories/${n}`,e=Object.keys(oc).find(i=>i.endsWith(t));return e?oc[e]:void 0}function af(n){if(n.essay)return Promise.resolve(n.essay);let t=lc.get(n.file);if(!t){const e=of(n.file);t=(e?e():Promise.reject(new Error(`缺少文稿 ${n.file}`))).then(i=>{const s=Qd(n.file,i);return n.essay=s,n.caption=s.lead,s}),lc.set(n.file,t)}return t}const ga=[];for(const n of Yd){const t=ef(n.path);ga.push(ac(t,String(n.n).padStart(2,"0"),n.name,t,n.addr,n.dist,n.level)),n.n===19&&ga.push(ac("watertower-insert","插篇","汉口水塔",tf,"中山大道与前进五路交汇处","江汉区","全国重点文保"))}const Zs=ga;function au(n){return Zs.find(t=>t.id===n)}function lf(n){const t=[],e=new Set,s=[...Zs.filter(r=>r.group!=="card")].sort((r,o)=>o.name.length-r.name.length);for(const r of s)rf(r).some(o=>o.length>=3&&n.includes(o))&&!e.has(r.id)&&(e.add(r.id),t.push(r));return t}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="187",ls={ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cf=0,cc=1,hf=2,Kr=1,uf=2,Os=3,Mi=0,Je=1,Te=2,cs=0,Gs=1,hc=2,uc=3,dc=4,df=5,rs=100,ff=101,pf=102,mf=103,gf=104,_f=200,xf=201,vf=202,yf=203,lu=204,cu=205,Mf=206,wf=207,Sf=208,Ef=209,bf=210,Tf=211,Af=212,Rf=213,Cf=214,_a=0,xa=1,va=2,Ks=3,ya=4,Ma=5,wa=6,Sa=7,yl=0,Pf=1,Lf=2,ti=0,hu=1,uu=2,du=3,Mo=4,fu=5,pu=6,mu=7,gu=300,ds=301,Js=302,Do=303,Io=304,Mn=1e3,nn=1001,Ea=1002,Ye=1003,Df=1004,gr=1005,an=1006,No=1007,_i=1008,pn=1009,_u=1010,xu=1011,Qs=1012,Ml=1013,Fn=1014,An=1015,zn=1016,wl=1017,Sl=1018,fs=1020,vu=35902,yu=35899,Mu=1021,wu=1022,Nn=1023,wi=1026,xi=1027,El=1028,bl=1029,Ni=1030,Tl=1031,Al=1033,Jr=33776,Qr=33777,to=33778,eo=33779,ba=35840,Ta=35841,Aa=35842,Ra=35843,Ca=36196,Pa=37492,La=37496,Da=37488,Ia=37489,oo=37490,Na=37491,Ua=37808,Oa=37809,Fa=37810,za=37811,Ba=37812,ka=37813,Ha=37814,Ga=37815,Va=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,ja=37821,$a=36492,Za=36494,Ka=36495,Ja=36283,Qa=36284,ao=36285,tl=36286,If=3200,lo=0,Nf=1,mi="",ze="srgb",co="srgb-linear",ho="linear",_e="srgb",Uo=7680,Uf=519,Of=512,Ff=513,zf=514,Su=515,Bf=516,kf=517,Eu=518,bu=519,Hf=35044,fc="300 es",Rn=2e3,tr=2001;function Gf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vf(){const n=uo("canvas");return n.style.display="block",n}const pc={};function mc(...n){const t="THREE."+n.shift();console.log(t,...n)}function Tu(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=Tu(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Tu(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hs(...n){const t=n.join(" ");t in pc||(pc[t]=!0,kt(...n))}function Wf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Xf={[_a]:_a,[va]:wa,[ya]:ya,[Ks]:Ma,[xa]:xa,[wa]:va,[Sa]:Sa,[Ma]:Ks};class Si{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gc=1234567;const Vs=Math.PI/180,ps=180/Math.PI;function zi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Rl(n,t){return(n%t+t)%t}function qf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yf(n,t,e){return n!==t?(e-n)/(t-n):0}function Ws(n,t,e){return(1-e)*n+e*t}function jf(n,t,e,i){return Ws(n,t,1-Math.exp(-e*i))}function $f(n,t=1){return t-Math.abs(Rl(n,t*2)-t)}function Zf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qf(n,t){return n+Math.random()*(t-n)}function tp(n){return n*(.5-Math.random())}function ep(n){n!==void 0&&(gc=n);let t=gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(n){return n*Vs}function ip(n){return n*ps}function sp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Au(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function op(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(n,t){if(t.constructor===Float32Array)return n;const e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Cu(n,t){if(t.constructor===Float32Array)return n;const e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const el={DEG2RAD:Vs,RAD2DEG:ps,generateUUID:zi,clamp:Zt,euclideanModulo:Rl,mapLinear:qf,inverseLerp:Yf,lerp:Ws,damp:jf,pingpong:$f,smoothstep:Zf,smootherstep:Kf,randInt:Jf,randFloat:Qf,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:Au,setQuaternionFromProperEuler:op,normalize:Cu,denormalize:Ru},Wl=class Wl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wl.prototype.isVector2=!0;let tt=Wl;class Bn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==d||c!==u||h!==p){let _=l*d+c*u+h*p+f*v;_<0&&(d=-d,u=-u,p=-p,v=-v,_=-_);let m=1-a;if(_<.9995){const y=Math.acos(_),w=Math.sin(y);m=Math.sin(m*y)/w,a=Math.sin(a*y)/w,l=l*m+d*a,c=c*m+u*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+d*a,c=c*m+u*a,h=h*m+p*a,f=f*m+v*a;const y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xl=class Xl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xl.prototype.isVector3=!0;let N=Xl;const Oo=new N,_c=new Bn,ql=class ql{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],v=s[0],_=s[3],m=s[6],y=s[1],w=s[4],M=s[7],S=s[2],b=s[5],g=s[8];return r[0]=o*v+a*y+l*S,r[3]=o*_+a*w+l*b,r[6]=o*m+a*M+l*g,r[1]=c*v+h*y+f*S,r[4]=c*_+h*w+f*b,r[7]=c*m+h*M+f*g,r[2]=d*v+u*y+p*S,r[5]=d*_+u*w+p*b,r[8]=d*m+u*M+p*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ql.prototype.isMatrix3=!0;let Yt=ql;const Fo=new Yt,xc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const n={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[co]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}const le=ap();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ki;class lp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ki===void 0&&(ki=uo("canvas")),ki.width=t.width,ki.height=t.height;const s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ki}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=uo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cp=0;class Pl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zo(s[o].image)):r.push(zo(s[o]))}else r=zo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}let hp=0;const Bo=new N;class Qe extends Si{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,i=nn,s=nn,r=an,o=_i,a=Nn,l=pn,c=Qe.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=zi(),this.name="",this.source=new Pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=gu;Qe.DEFAULT_ANISOTROPY=1;const Yl=class Yl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],v=l[2],_=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+_)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(u+1)/2,S=(m+1)/2,b=(h+d)/4,g=(f+v)/4,x=(p+_)/4;return w>M&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=g/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=x/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=x/r),this.set(i,s,r,e),this}let y=Math.sqrt((_-p)*(_-p)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(_-p)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yl.prototype.isVector4=!0;let Ce=Yl;class up extends Si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends up{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Pu extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const yo=class yo{constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,p,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,p,v,_)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,p,v,_){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=v,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yo().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),o=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,p=c*h,v=c*f;e[0]=d+v*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,p=c*h,v=c*f;e[0]=d-v*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,u=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,u=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-v*f}else if(t.order==="XZY"){const d=o*l,u=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,i){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(i,hn),li.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(i,hn)),li.normalize(),_r.crossVectors(hn,li),s[0]=li.x,s[4]=_r.x,s[8]=hn.x,s[1]=li.y,s[5]=_r.y,s[9]=hn.y,s[2]=li.z,s[6]=_r.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],v=i[6],_=i[10],m=i[14],y=i[3],w=i[7],M=i[11],S=i[15],b=s[0],g=s[4],x=s[8],A=s[12],R=s[1],L=s[5],U=s[9],H=s[13],D=s[2],z=s[6],V=s[10],P=s[14],k=s[3],I=s[7],W=s[11],F=s[15];return r[0]=o*b+a*R+l*D+c*k,r[4]=o*g+a*L+l*z+c*I,r[8]=o*x+a*U+l*V+c*W,r[12]=o*A+a*H+l*P+c*F,r[1]=h*b+f*R+d*D+u*k,r[5]=h*g+f*L+d*z+u*I,r[9]=h*x+f*U+d*V+u*W,r[13]=h*A+f*H+d*P+u*F,r[2]=p*b+v*R+_*D+m*k,r[6]=p*g+v*L+_*z+m*I,r[10]=p*x+v*U+_*V+m*W,r[14]=p*A+v*H+_*P+m*F,r[3]=y*b+w*R+M*D+S*k,r[7]=y*g+w*L+M*z+S*I,r[11]=y*x+w*U+M*V+S*W,r[15]=y*A+w*H+M*P+S*F,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],v=t[7],_=t[11],m=t[15],y=l*u-c*d,w=a*u-c*f,M=a*d-l*f,S=o*u-c*h,b=o*d-l*h,g=o*f-a*h;return e*(v*y-_*w+m*M)-i*(p*y-_*S+m*b)+s*(p*w-v*S+m*g)-r*(p*M-v*b+_*g)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],v=t[13],_=t[14],m=t[15],y=e*a-i*o,w=e*l-s*o,M=e*c-r*o,S=i*l-s*a,b=i*c-r*a,g=s*c-r*l,x=h*v-f*p,A=h*_-d*p,R=h*m-u*p,L=f*_-d*v,U=f*m-u*v,H=d*m-u*_,D=y*H-w*U+M*L+S*R-b*A+g*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/D;return t[0]=(a*H-l*U+c*L)*z,t[1]=(s*U-i*H-r*L)*z,t[2]=(v*g-_*b+m*S)*z,t[3]=(d*b-f*g-u*S)*z,t[4]=(l*R-o*H-c*A)*z,t[5]=(e*H-s*R+r*A)*z,t[6]=(_*M-p*g-m*w)*z,t[7]=(h*g-d*M+u*w)*z,t[8]=(o*U-a*R+c*x)*z,t[9]=(i*R-e*U-r*x)*z,t[10]=(p*b-v*M+m*y)*z,t[11]=(f*M-h*b-u*y)*z,t[12]=(a*A-o*L-l*x)*z,t[13]=(e*L-i*A+s*x)*z,t[14]=(v*w-p*S-_*y)*z,t[15]=(h*S-f*w+d*y)*z,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,v=o*h,_=o*f,m=a*f,y=l*c,w=l*h,M=l*f,S=i.x,b=i.y,g=i.z;return s[0]=(1-(v+m))*S,s[1]=(u+M)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(d+m))*b,s[6]=(_+y)*b,s[7]=0,s[8]=(p+w)*g,s[9]=(_-y)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Hi.set(s[0],s[1],s[2]).length();const a=Hi.set(s[4],s[5],s[6]).length(),l=Hi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Sn.copy(this);const c=1/o,h=1/a,f=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,e.setFromRotationMatrix(Sn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Rn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Rn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===tr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Rn,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Rn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===tr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};yo.prototype.isMatrix4=!0;let ce=yo;const Hi=new N,Sn=new ce,fp=new N(0,0,0),pp=new N(1,1,1),li=new N,_r=new N,hn=new N,yc=new ce,Mc=new Bn;class ii{constructor(t=0,e=0,i=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mp=0;const wc=new N,Gi=new Bn,Gn=new ce,xr=new N,Ts=new N,gp=new N,_p=new Bn,Sc=new N(1,0,0),Ec=new N(0,1,0),bc=new N(0,0,1),Tc={type:"added"},xp={type:"removed"},Vi={type:"childadded",child:null},ko={type:"childremoved",child:null};class xe extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new N,e=new ii,i=new Bn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Yt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xr.copy(t):xr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ts,xr,this.up):Gn.lookAt(xr,Ts,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xe.DEFAULT_UP=new N(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class De extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vp={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const _=e.getJointPose(v,i),m=this._getHandJoint(c,v);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Go(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Rl(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Go(o,r,t+1/3),this.g=Go(o,r,t),this.b=Go(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=Lu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return le.workingToColorSpace(Ke.copy(this),t),Math.round(Zt(Ke.r*255,0,255))*65536+Math.round(Zt(Ke.g*255,0,255))*256+Math.round(Zt(Ke.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ke.copy(this),e);const i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=ze){le.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,s=Ke.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(vr);const i=Ws(ci.h,vr.h,e),s=Ws(ci.s,vr.s,e),r=Ws(ci.l,vr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Gt;Gt.NAMES=Lu;class wo{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new wo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dl extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const En=new N,Vn=new N,Vo=new N,Wn=new N,Wi=new N,Xi=new N,Ac=new N,Wo=new N,Xo=new N,qo=new N,Yo=new Ce,jo=new Ce,$o=new Ce;class Tn{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),En.subVectors(t,e),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){En.subVectors(s,e),Vn.subVectors(i,e),Vo.subVectors(t,e);const o=En.dot(En),a=En.dot(Vn),l=En.dot(Vo),c=Vn.dot(Vn),h=Vn.dot(Vo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yo.setScalar(0),jo.setScalar(0),$o.setScalar(0),Yo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,i),$o.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yo,r.x),o.addScaledVector(jo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(t,e,i,s){return En.subVectors(i,e),Vn.subVectors(t,e),En.cross(Vn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),En.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Wi.subVectors(s,i),Xi.subVectors(r,i),Wo.subVectors(t,i);const l=Wi.dot(Wo),c=Xi.dot(Wo);if(l<=0&&c<=0)return e.copy(i);Xo.subVectors(t,s);const h=Wi.dot(Xo),f=Xi.dot(Xo);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Wi,o);qo.subVectors(t,r);const u=Wi.dot(qo),p=Xi.dot(qo);if(p>=0&&u<=p)return e.copy(r);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Xi,a);const _=h*p-u*f;if(_<=0&&f-h>=0&&u-p>=0)return Ac.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Ac,a);const m=1/(_+v+d);return o=v*m,a=d*m,e.copy(i).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Cn{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yr.copy(i.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(As),Mr.subVectors(this.max,As),qi.subVectors(t.a,As),Yi.subVectors(t.b,As),ji.subVectors(t.c,As),hi.subVectors(Yi,qi),ui.subVectors(ji,Yi),Pi.subVectors(qi,ji);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Pi.y,Pi.x,0];return!Zo(e,qi,Yi,ji,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,qi,Yi,ji,Mr))?!1:(wr.crossVectors(hi,ui),e=[wr.x,wr.y,wr.z],Zo(e,qi,Yi,ji,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new N,new N,new N,new N,new N,new N,new N,new N],bn=new N,yr=new Cn,qi=new N,Yi=new N,ji=new N,hi=new N,ui=new N,Pi=new N,As=new N,Mr=new N,wr=new N,Li=new N;function Zo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Li.fromArray(n,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=i.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fe=new N,Sr=new tt;let yp=0;class On extends Si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.array)}}class Du extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Iu extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xt extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Mp=new Cn,Rs=new N,Ko=new N;class cr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Mp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);const e=Rs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(Ko)),this.expandByPoint(Rs.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let wp=0;const _n=new ce,Jo=new xe,$i=new N,un=new Cn,Cs=new Cn,Xe=new N;class Ee extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gf(t)?Iu:Du)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(un.min,Cs.min),un.expandByPoint(Xe),Xe.addVectors(un.max,Cs.max),un.expandByPoint(Xe)):(un.expandByPoint(Cs.min),un.expandByPoint(Cs.max))}un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&($i.fromBufferAttribute(t,c),Xe.add($i)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new N,l[A]=new N;const h=new N,f=new N,d=new N,u=new tt,p=new tt,v=new tt,_=new N,m=new N;function y(A,R,L){c[A]=c[R]=c[L]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),f.sub(h),d.sub(h),p.sub(u),v.sub(u);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(_.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(U),a[A].add(_),a[R].add(_),a[L].add(_),l[A].add(m),l[R].add(m),l[L].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,R=w.length;A<R;++A){const L=w[A],U=L.start,H=L.count;for(let D=U,z=U+H;D<z;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new N,S=new N,b=new N,g=new N;function x(A){b.fromBufferAttribute(s,A),g.copy(b);const R=a[A];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),S.crossVectors(g,R);const U=S.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,U)}for(let A=0,R=i.count;A<R;++A)c[A]&&x(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){const p=t.getX(d+0),v=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,_),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let u=0,p=0;for(let v=0,_=l.length;v<_;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new On(d,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qo=new N,Sp=new N,Ep=new Yt;class Kn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Qo.subVectors(i,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ep.getNormalMatrix(t),s=this.coplanarPoint(Qo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let bp=0;class ws extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Gs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const qn=new N,ta=new N,Er=new N,br=new N;class Il{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ta.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),br.copy(this.origin).sub(ta);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=br.dot(this.direction),l=-br.dot(Er),c=br.lengthSq(),h=Math.abs(1-o*o);let f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){const v=1/h;f*=v,d*=v,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ta).addScaledVector(Er,d),u}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,v=e.y-o.y,_=e.z-o.z,m=i.x-o.x,y=i.y-o.y,w=i.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h);let g,x,A,R,L,U,H,D,z,V,P,k;if(M>=S&&M>=b?(A=l,U=f,z=p,k=m,l>=0?(g=c,x=h,R=d,L=u,H=v,D=_,V=y,P=w):(g=h,x=c,R=u,L=d,H=_,D=v,V=w,P=y)):S>=b?(A=c,U=d,z=v,k=y,c>=0?(g=h,x=l,R=u,L=f,H=_,D=p,V=w,P=m):(g=l,x=h,R=f,L=u,H=p,D=_,V=m,P=w)):(A=h,U=u,z=_,k=w,h>=0?(g=l,x=c,R=f,L=d,H=p,D=v,V=m,P=y):(g=c,x=l,R=d,L=f,H=v,D=p,V=y,P=m)),A===0)return null;const I=g/A,W=x/A,F=1/A,Z=R-I*U,ot=L-W*U,X=H-I*z,nt=D-W*z,lt=V-I*k,Mt=P-W*k,rt=lt*nt-Mt*X,Tt=Z*Mt-ot*lt,Kt=X*ot-nt*Z;if(s){if(rt<0||Tt<0||Kt<0)return null}else if((rt<0||Tt<0||Kt<0)&&(rt>0||Tt>0||Kt>0))return null;const Pt=rt+Tt+Kt;if(Pt===0)return null;const Vt=F*(rt*U+Tt*z+Kt*k);return(Pt>0?Vt<0:Vt>0)?null:this.at(Vt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nu extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Rc=new ce,Di=new Il,Tr=new cr,Cc=new N,Ar=new N,Rr=new N,Cr=new N,ea=new N,Pr=new N,Pc=new N,Lr=new N;class at extends xe{constructor(t=new Ee,e=new Nu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(ea.fromBufferAttribute(f,t),o?Pr.addScaledVector(ea,h):Pr.addScaledVector(ea.sub(e),h))}e.add(Pr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Tr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Tr,Cc)===null||Di.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&Di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const _=d[p],m=o[_.materialIndex],y=Math.max(_.start,u.start),w=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let M=y,S=w;M<S;M+=3){const b=a.getX(M),g=a.getX(M+1),x=a.getX(M+2);s=Dr(this,m,t,i,c,h,f,b,g,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let _=p,m=v;_<m;_+=3){const y=a.getX(_),w=a.getX(_+1),M=a.getX(_+2);s=Dr(this,o,t,i,c,h,f,y,w,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const _=d[p],m=o[_.materialIndex],y=Math.max(_.start,u.start),w=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let M=y,S=w;M<S;M+=3){const b=M,g=M+1,x=M+2;s=Dr(this,m,t,i,c,h,f,b,g,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let _=p,m=v;_<m;_+=3){const y=_,w=_+1,M=_+2;s=Dr(this,o,t,i,c,h,f,y,w,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function Tp(n,t,e,i,s,r,o,a){let l;if(t.side===Je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;Lr.copy(a),Lr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:n}}function Dr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ar),n.getVertexPosition(l,Rr),n.getVertexPosition(c,Cr);const h=Tp(n,t,e,i,Ar,Rr,Cr,Pc);if(h){const f=new N;Tn.getBarycoord(Pc,Ar,Rr,Cr,f),s&&(h.uv=Tn.getInterpolatedAttribute(s,a,l,c,f,new tt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,l,c,f,new tt)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};Tn.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=f}return h}class Uu extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ye,h=Ye,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lc extends On{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new ce,Dc=new ce,Ir=[],Ic=new Cn,Ap=new ce,Ps=new at,Ls=new cr;class be extends at{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zi),Ic.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zi),Ls.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Dc.multiplyMatrices(i,Zi),Ps.matrixWorld=Dc,Ps.raycast(t,Ir);for(let o=0,a=Ir.length;o<a;o++){const l=Ir[o];l.instanceId=r,l.object=this,e.push(l)}Ir.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uu(new Float32Array(s*this.count),s,this.count,El,An));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ii=new cr,Rp=new tt(.5,.5),Nr=new N;class er{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],v=r[9],_=r[10],m=r[11],y=r[12],w=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,m-p,S-y).normalize(),s[1].setComponents(c+o,u+h,m+p,S+y).normalize(),s[2].setComponents(c+a,u+f,m+v,S+w).normalize(),s[3].setComponents(c-a,u-f,m-v,S-w).normalize(),i)s[4].setComponents(l,d,_,M).normalize(),s[5].setComponents(c-l,u-d,m-_,S-M).normalize();else if(s[4].setComponents(c-l,u-d,m-_,S-M).normalize(),e===Rn)s[5].setComponents(c+l,u+d,m+_,S+M).normalize();else if(e===tr)s[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=Rp.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nc=new ce;class Nl{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new er),i[s].setFromProjectionMatrix(Nc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new er),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Nl().copy(this)}}class Ou extends Qe{constructor(t=[],e=ds,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ui extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ms extends Qe{constructor(t,e,i=Fn,s,r,o,a=Ye,l=Ye,c,h=wi,f=1){if(h!==wi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Fu extends ms{constructor(t,e=Fn,i=ds,s,r,o=Ye,a=Ye,l,c=wi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zu extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Bt extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function p(v,_,m,y,w,M,S,b,g,x,A){const R=M/g,L=S/x,U=M/2,H=S/2,D=b/2,z=g+1,V=x+1;let P=0,k=0;const I=new N;for(let W=0;W<V;W++){const F=W*L-H;for(let Z=0;Z<z;Z++){const ot=Z*R-U;I[v]=ot*y,I[_]=F*w,I[m]=D,c.push(I.x,I.y,I.z),I[v]=0,I[_]=0,I[m]=b>0?1:-1,h.push(I.x,I.y,I.z),f.push(Z/g),f.push(1-W/x),P+=1}}for(let W=0;W<x;W++)for(let F=0;F<g;F++){const Z=d+F+z*W,ot=d+F+z*(W+1),X=d+(F+1)+z*(W+1),nt=d+(F+1)+z*W;l.push(Z,ot,nt),l.push(ot,X,nt),k+=6}a.addGroup(u,k,A),u+=k,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class gs extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new N,h=new tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ie extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let p=0;const v=[],_=i/2;let m=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2));function y(){const M=new N,S=new N;let b=0;const g=(e-t)/i;for(let x=0;x<=r;x++){const A=[],R=x/r,L=R*(e-t)+t;for(let U=0;U<=s;U++){const H=U/s,D=H*l+a,z=Math.sin(D),V=Math.cos(D);S.x=L*z,S.y=-R*i+_,S.z=L*V,f.push(S.x,S.y,S.z),M.set(z,g,V).normalize(),d.push(M.x,M.y,M.z),u.push(H,1-R),A.push(p++)}v.push(A)}for(let x=0;x<s;x++)for(let A=0;A<r;A++){const R=v[A][x],L=v[A+1][x],U=v[A+1][x+1],H=v[A][x+1];(t>0||A!==0)&&(h.push(R,L,H),b+=3),(e>0||A!==r-1)&&(h.push(L,U,H),b+=3)}c.addGroup(m,b,0),m+=b}function w(M){const S=p,b=new tt,g=new N;let x=0;const A=M===!0?t:e,R=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,_*R,0),d.push(0,R,0),u.push(.5,.5),p++;const L=p;for(let U=0;U<=s;U++){const D=U/s*l+a,z=Math.cos(D),V=Math.sin(D);g.x=A*V,g.y=_*R,g.z=A*z,f.push(g.x,g.y,g.z),d.push(0,R,0),b.x=z*.5+.5,b.y=V*.5*R+.5,u.push(b.x,b.y),p++}for(let U=0;U<s;U++){const H=S+U,D=L+U;M===!0?h.push(D,D+1,H):h.push(D+1,D,H),x+=3}c.addGroup(m,x,M===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ei extends Ie{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ei(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new tt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,s=[],r=[],o=[],a=new N,l=new ce;for(let u=0;u<=t;u++){const p=u/t;s[u]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Zt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ul extends kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cp extends Ul{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ol(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Uc=new N,Oc=new N,na=new Ol,ia=new Ol,sa=new Ol;class Pp extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oc.subVectors(s[0],s[1]).add(s[0]),c=Oc);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),_<1e-4&&(_=v),na.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,v,_),ia.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,v,_),sa.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,v,_)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ia.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),sa.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(na.calc(l),ia.calc(l),sa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Lp(n,t){const e=1-n;return e*e*t}function Dp(n,t){return 2*(1-n)*n*t}function Ip(n,t){return n*n*t}function Xs(n,t,e,i){return Lp(n,t)+Dp(n,e)+Ip(n,i)}function Np(n,t){const e=1-n;return e*e*e*t}function Up(n,t){const e=1-n;return 3*e*e*n*t}function Op(n,t){return 3*(1-n)*n*n*t}function Fp(n,t){return n*n*n*t}function qs(n,t,e,i,s){return Np(n,t)+Up(n,e)+Op(n,i)+Fp(n,s)}class Bu extends kn{constructor(t=new tt,e=new tt,i=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new tt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zp extends kn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y),qs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ku extends kn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bp extends kn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends kn{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kp extends kn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y),Xs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Fc(a,l.x,c.x,h.x,f.x),Fc(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new tt().fromArray(s))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:Cp,CatmullRomCurve3:Pp,CubicBezierCurve:Bu,CubicBezierCurve3:zp,EllipseCurve:Ul,LineCurve:ku,LineCurve3:Bp,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:kp,SplineCurve:Gu});class Hp extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class si extends Hp{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ku(this.currentPoint.clone(),new tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Hu(this.currentPoint.clone(),new tt(t,e),new tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Bu(this.currentPoint.clone(),new tt(t,e),new tt(i,s),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Gu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Ul(t,e,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ln extends si{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new si().fromJSON(s))}return this}}function Gp(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Vu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Yp(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){const u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return nr(r,o,e,a,l,c,0),o}function Vu(n,t,e,i,s){let r;if(s===sm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=zc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=zc(o/i|0,n[o],n[o+1],r);return r&&_s(r,r.next)&&(sr(r),r=r.next),r}function Oi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_s(e,e.next)||Pe(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function nr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Jp(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Wp(n,i,s,r):Vp(n)){t.push(l.i,n.i,c.i),sr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Xp(Oi(n),t),nr(n,t,e,i,s,r,2)):o===2&&qp(n,t,e,i,s,r):nr(Oi(n),t,e,i,s,r,1);break}}}function Vp(n){const t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Fs(s,a,r,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wp(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),v=Math.max(a,l,c),_=Math.max(h,f,d),m=il(u,p,t,e,i),y=il(v,_,t,e,i);let w=n.prevZ,M=n.nextZ;for(;w&&w.z>=m&&M&&M.z<=y;){if(w.x>=u&&w.x<=v&&w.y>=p&&w.y<=_&&w!==s&&w!==o&&Fs(a,h,l,f,c,d,w.x,w.y)&&Pe(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=u&&M.x<=v&&M.y>=p&&M.y<=_&&M!==s&&M!==o&&Fs(a,h,l,f,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=u&&w.x<=v&&w.y>=p&&w.y<=_&&w!==s&&w!==o&&Fs(a,h,l,f,c,d,w.x,w.y)&&Pe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=v&&M.y>=p&&M.y<=_&&M!==s&&M!==o&&Fs(a,h,l,f,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xp(n,t){let e=n;do{const i=e.prev,s=e.next.next;!_s(i,s)&&Xu(i,e,e.next,s)&&ir(i,s)&&ir(s,i)&&(t.push(i.i,e.i,s.i),sr(e),sr(e.next),e=n=s),e=e.next}while(e!==n);return Oi(e)}function qp(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&em(o,a)){let l=qu(o,a);o=Oi(o,o.next),l=Oi(l,l.next),nr(o,t,e,i,s,r,0),nr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Yp(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Vu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(tm(c))}s.sort(jp);for(let r=0;r<s.length;r++)e=$p(s[r],e);return e}function jp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $p(n,t){const e=Zp(n,t);if(!e)return t;const i=qu(e,n);return Oi(i,i.next),Oi(e,e.next)}function Zp(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(_s(n,e))return e;do{if(_s(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Wu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);ir(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Kp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Kp(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function Jp(n,t,e,i){let s=n;do s.z===0&&(s.z=il(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function il(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wu(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fs(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Wu(n,t,e,i,s,r,o,a)}function em(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!nm(n,t)&&(ir(n,t)&&ir(t,n)&&im(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||_s(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _s(n,t){return n.x===t.x&&n.y===t.y}function Xu(n,t,e,i){const s=Or(Pe(n,t,e)),r=Or(Pe(n,t,i)),o=Or(Pe(e,i,n)),a=Or(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Ur(n,e,t)||r===0&&Ur(n,i,t)||o===0&&Ur(e,n,i)||a===0&&Ur(e,t,i))}function Ur(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Or(n){return n>0?1:n<0?-1:0}function nm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ir(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function im(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function qu(n,t){const e=sl(n.i,n.x,n.y),i=sl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zc(n,t,e,i){const s=sl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class rm{static triangulate(t,e,i=2){return Gp(t,e,i)}}class yn{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return yn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Bc(t),kc(i,t);let o=t.length;e.forEach(Bc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kc(i,e[l]);const a=rm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Bc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function kc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Pn extends Ee{constructor(t=new ln([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:om;let w,M=!1,S,b,g,x;if(m){w=m.getSpacedPoints(h),M=!0,d=!1;const it=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,it),b=new N,g=new N,x=new N}d||(_=0,u=0,p=0,v=0);const A=a.extractPoints(c);let R=A.shape;const L=A.holes;if(!yn.isClockWise(R)){R=R.reverse();for(let it=0,ct=L.length;it<ct;it++){const pt=L[it];yn.isClockWise(pt)&&(L[it]=pt.reverse())}}function H(it){const pt=10000000000000001e-36;let bt=it[0];for(let vt=1;vt<=it.length;vt++){const $t=vt%it.length,Ut=it[$t],ne=Ut.x-bt.x,ie=Ut.y-bt.y,fe=ne*ne+ie*ie,G=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(bt.x),Math.abs(bt.y)),Ue=pt*G*G;if(fe<=Ue){it.splice($t,1),vt--;continue}bt=Ut}}H(R),L.forEach(H);const D=L.length,z=R;for(let it=0;it<D;it++){const ct=L[it];R=R.concat(ct)}function V(it,ct,pt){return ct||de("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ct,pt)}const P=R.length;function k(it,ct,pt){let bt,vt,$t;const Ut=it.x-ct.x,ne=it.y-ct.y,ie=pt.x-it.x,fe=pt.y-it.y,G=Ut*Ut+ne*ne,Ue=Ut*fe-ne*ie;if(Math.abs(Ue)>Number.EPSILON){const ee=Math.sqrt(G),ve=Math.sqrt(ie*ie+fe*fe),wt=ct.x-ne/ee,Le=ct.y+Ut/ee,zt=pt.x-fe/ve,Wt=pt.y+ie/ve,C=((zt-wt)*fe-(Wt-Le)*ie)/(Ut*fe-ne*ie);bt=wt+Ut*C-it.x,vt=Le+ne*C-it.y;const E=bt*bt+vt*vt;if(E<=2)return new tt(bt,vt);$t=Math.sqrt(E/2)}else{let ee=!1;Ut>Number.EPSILON?ie>Number.EPSILON&&(ee=!0):Ut<-Number.EPSILON?ie<-Number.EPSILON&&(ee=!0):Math.sign(ne)===Math.sign(fe)&&(ee=!0),ee?(bt=-ne,vt=Ut,$t=Math.sqrt(G)):(bt=Ut,vt=ne,$t=Math.sqrt(G/2))}return new tt(bt/$t,vt/$t)}const I=[];for(let it=0,ct=z.length,pt=ct-1,bt=it+1;it<ct;it++,pt++,bt++)pt===ct&&(pt=0),bt===ct&&(bt=0),I[it]=k(z[it],z[pt],z[bt]);const W=[];let F,Z=I.concat();for(let it=0,ct=D;it<ct;it++){const pt=L[it];F=[];for(let bt=0,vt=pt.length,$t=vt-1,Ut=bt+1;bt<vt;bt++,$t++,Ut++)$t===vt&&($t=0),Ut===vt&&(Ut=0),F[bt]=k(pt[bt],pt[$t],pt[Ut]);W.push(F),Z=Z.concat(F)}let ot;if(_===0)ot=yn.triangulateShape(z,L);else{const it=[],ct=[];for(let pt=0;pt<_;pt++){const bt=pt/_,vt=u*Math.cos(bt*Math.PI/2),$t=p*Math.sin(bt*Math.PI/2)+v;for(let Ut=0,ne=z.length;Ut<ne;Ut++){const ie=V(z[Ut],I[Ut],$t);Tt(ie.x,ie.y,-vt),bt===0&&it.push(ie)}for(let Ut=0,ne=D;Ut<ne;Ut++){const ie=L[Ut];F=W[Ut];const fe=[];for(let G=0,Ue=ie.length;G<Ue;G++){const ee=V(ie[G],F[G],$t);Tt(ee.x,ee.y,-vt),bt===0&&fe.push(ee)}bt===0&&ct.push(fe)}}ot=yn.triangulateShape(it,ct)}const X=ot.length,nt=p+v;for(let it=0;it<P;it++){const ct=d?V(R[it],Z[it],nt):R[it];M?(g.copy(S.normals[0]).multiplyScalar(ct.x),b.copy(S.binormals[0]).multiplyScalar(ct.y),x.copy(w[0]).add(g).add(b),Tt(x.x,x.y,x.z)):Tt(ct.x,ct.y,0)}for(let it=1;it<=h;it++)for(let ct=0;ct<P;ct++){const pt=d?V(R[ct],Z[ct],nt):R[ct];M?(g.copy(S.normals[it]).multiplyScalar(pt.x),b.copy(S.binormals[it]).multiplyScalar(pt.y),x.copy(w[it]).add(g).add(b),Tt(x.x,x.y,x.z)):Tt(pt.x,pt.y,f/h*it)}for(let it=_-1;it>=0;it--){const ct=it/_,pt=u*Math.cos(ct*Math.PI/2),bt=p*Math.sin(ct*Math.PI/2)+v;for(let vt=0,$t=z.length;vt<$t;vt++){const Ut=V(z[vt],I[vt],bt);Tt(Ut.x,Ut.y,f+pt)}for(let vt=0,$t=L.length;vt<$t;vt++){const Ut=L[vt];F=W[vt];for(let ne=0,ie=Ut.length;ne<ie;ne++){const fe=V(Ut[ne],F[ne],bt);M?Tt(fe.x,fe.y+w[h-1].y,w[h-1].x+pt):Tt(fe.x,fe.y,f+pt)}}}lt(),Mt();function lt(){const it=s.length/3;if(d){let ct=0,pt=P*ct;for(let bt=0;bt<X;bt++){const vt=ot[bt];Kt(vt[2]+pt,vt[1]+pt,vt[0]+pt)}ct=h+_*2,pt=P*ct;for(let bt=0;bt<X;bt++){const vt=ot[bt];Kt(vt[0]+pt,vt[1]+pt,vt[2]+pt)}}else{for(let ct=0;ct<X;ct++){const pt=ot[ct];Kt(pt[2],pt[1],pt[0])}for(let ct=0;ct<X;ct++){const pt=ot[ct];Kt(pt[0]+P*h,pt[1]+P*h,pt[2]+P*h)}}i.addGroup(it,s.length/3-it,0)}function Mt(){const it=s.length/3;let ct=0;rt(z,ct),ct+=z.length;for(let pt=0,bt=L.length;pt<bt;pt++){const vt=L[pt];rt(vt,ct),ct+=vt.length}i.addGroup(it,s.length/3-it,1)}function rt(it,ct){let pt=it.length;for(;--pt>=0;){const bt=pt;let vt=pt-1;vt<0&&(vt=it.length-1);for(let $t=0,Ut=h+_*2;$t<Ut;$t++){const ne=P*$t,ie=P*($t+1),fe=ct+bt+ne,G=ct+vt+ne,Ue=ct+vt+ie,ee=ct+bt+ie;Pt(fe,G,Ue,ee)}}}function Tt(it,ct,pt){l.push(it),l.push(ct),l.push(pt)}function Kt(it,ct,pt){Vt(it),Vt(ct),Vt(pt);const bt=s.length/3,vt=y.generateTopUV(i,s,bt-3,bt-2,bt-1);qt(vt[0]),qt(vt[1]),qt(vt[2])}function Pt(it,ct,pt,bt){Vt(it),Vt(ct),Vt(bt),Vt(ct),Vt(pt),Vt(bt);const vt=s.length/3,$t=y.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);qt($t[0]),qt($t[1]),qt($t[3]),qt($t[1]),qt($t[2]),qt($t[3])}function Vt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function qt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return am(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nl[s.type]().fromJSON(s)),new Pn(i,t.options)}}const om={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],v=t[r*3],_=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-f),new tt(d,1-p),new tt(v,1-m)]:[new tt(a,1-l),new tt(h,1-f),new tt(u,1-p),new tt(_,1-m)]}};function am(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ss extends Ee{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,f=new N,d=new tt,u=new N,p=new N,v=new N;let _=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:_=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-_,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:_=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-_,u.z=m*0,p.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(p)}for(let y=0;y<=e;y++){const w=i+y*h*s,M=Math.sin(w),S=Math.cos(w);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*S,o.push(f.x,f.y,f.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);const g=l[3*b+0]*M,x=l[3*b+1],A=l[3*b+0]*S;c.push(g,x,A)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){const M=w+y*t.length,S=M,b=M+t.length,g=M+t.length+1,x=M+1;r.push(S,b,x),r.push(g,x,b)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.points,t.segments,t.phiStart,t.phiLength)}}class sn extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],v=[],_=[];for(let m=0;m<h;m++){const y=m*d-o;for(let w=0;w<c;w++){const M=w*f-r;p.push(M,-y,0),v.push(0,0,1),_.push(w/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const w=y+c*m,M=y+c*(m+1),S=y+1+c*(m+1),b=y+1+c*m;u.push(w,M,b),u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}class So extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const d=(e-t)/s,u=new N,p=new tt;for(let v=0;v<=s;v++){for(let _=0;_<=i;_++){const m=r+_/i*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let v=0;v<s;v++){const _=v*(i+1);for(let m=0;m<i;m++){const y=m+_,w=y,M=y+i+1,S=y+i+2,b=y+1;a.push(w,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rr extends Ee{constructor(t=new ln([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const p=d.holes;yn.isClockWise(u)===!1&&(u=u.reverse());for(let _=0,m=p.length;_<m;_++){const y=p[_];yn.isClockWise(y)===!0&&(p[_]=y.reverse())}const v=yn.triangulateShape(u,p);for(let _=0,m=p.length;_<m;_++){const y=p[_];u=u.concat(y)}for(let _=0,m=u.length;_<m;_++){const y=u[_];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let _=0,m=v.length;_<m;_++){const y=v[_],w=y[0]+f,M=y[1]+f,S=y[2]+f;i.push(w,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return lm(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new rr(i,t.curveSegments)}}function lm(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Bi extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new N,d=new N,u=[],p=[],v=[],_=[];for(let m=0;m<=i;m++){const y=[],w=m/i,M=o+w*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S);let g=0;m===0&&o===0?g=.5/e:m===i&&l===Math.PI&&(g=-.5/e);for(let x=0;x<=e;x++){const A=x/e,R=s+A*r;f.x=-b*Math.cos(R),f.y=S,f.z=b*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),_.push(A+g,1-w),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){const w=h[m][y+1],M=h[m][y],S=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&u.push(w,M,b),(m!==i-1||l<Math.PI)&&u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Eo extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],f=[],d=new N,u=new N,p=new N;for(let v=0;v<=i;v++){const _=o+v/i*a;for(let m=0;m<=s;m++){const y=m/s*r;u.x=(t+e*Math.cos(_))*Math.cos(y),u.y=(t+e*Math.cos(_))*Math.sin(y),u.z=e*Math.sin(_),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let _=1;_<=s;_++){const m=(s+1)*v+_-1,y=(s+1)*(v-1)+_-1,w=(s+1)*(v-1)+_,M=(s+1)*v+_;l.push(m,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function xs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Hc(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function en(n){const t={};for(let e=0;e<n.length;e++){const i=xs(n[e]);for(const s in i)t[s]=i[s]}return t}function Hc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const hm={clone:xs,merge:en};var um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class fm extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ae extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pm extends Ae{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gn extends ws{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mm extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gm extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class bo extends xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ju extends bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ra=new ce,Gc=new N,Vc=new N;class Fl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ra,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fr=new N,zr=new Bn,Ln=new N;class $u extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fr,zr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,zr,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Fr,zr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,zr,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const di=new N,Wc=new tt,Xc=new tt;class on extends $u{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class _m extends Fl{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ps*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class xm extends bo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _m}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class vm extends Fl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class ym extends bo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Zu extends $u{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mm extends Fl{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ys extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Mm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ki=-90,Ji=1;class rl extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ki,Ji,t,e);s.layers=this.layers,this.add(s);const r=new on(Ki,Ji,t,e);r.layers=this.layers,this.add(r);const o=new on(Ki,Ji,t,e);o.layers=this.layers,this.add(o);const a=new on(Ki,Ji,t,e);a.layers=this.layers,this.add(a);const l=new on(Ki,Ji,t,e);l.layers=this.layers,this.add(l);const c=new on(Ki,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class wm extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const qc=new ce;class Ku{constructor(t,e,i=0,s=1/0){this.ray=new Il(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(t,e=!0,i=[]){return ol(t,this,i,e),i.sort(Yc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ol(t[s],this,i,e);return i.sort(Yc),i}}function Yc(n,t){return n.distance-t.distance}function ol(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)ol(r[o],t,e,!0)}}class Ju{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,kt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class jc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Sm extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function $c(n,t,e,i){const s=Em(i);switch(e){case Mu:return n*t;case El:return n*t/s.components*s.byteLength;case bl:return n*t/s.components*s.byteLength;case Ni:return n*t*2/s.components*s.byteLength;case Tl:return n*t*2/s.components*s.byteLength;case wu:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case Al:return n*t*4/s.components*s.byteLength;case Jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ta:case Ra:return Math.max(n,16)*Math.max(t,8)/4;case ba:case Aa:return Math.max(n,8)*Math.max(t,8)/2;case Ca:case Pa:case Da:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case La:case oo:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $a:case Za:case Ka:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ja:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ao:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(n){switch(n){case pn:case _u:return{byteLength:1,components:1};case Qs:case xu:case zn:return{byteLength:2,components:1};case wl:case Sl:return{byteLength:2,components:4};case Fn:case Ml:case An:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qu(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bm(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){const p=f[d],v=f[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){const v=f[u];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,S0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,E0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Im,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Om,beginnormal_vertex:Fm,bsdfs:zm,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:jm,common:$m,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Km,displacementmap_vertex:Jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:_0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:w0,lights_physical_pars_fragment:S0,lights_fragment_begin:E0,lights_fragment_maps:b0,lights_fragment_end:T0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:I0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:F0,morphinstance_vertex:z0,morphcolor_vertex:B0,morphnormal_vertex:k0,morphtarget_pars_vertex:H0,morphtarget_vertex:G0,normal_fragment_begin:V0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:J0,opaque_fragment:Q0,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:wg,uv_vertex:Sg,worldpos_vertex:Eg,background_vert:bg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distance_vert:Ig,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Og,linedashed_vert:Fg,linedashed_frag:zg,meshbasic_vert:Bg,meshbasic_frag:kg,meshlambert_vert:Hg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:jg,meshphysical_vert:$g,meshphysical_frag:Zg,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:Qg,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},Rt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},In={basic:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:en([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:en([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:en([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:en([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:en([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:en([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:en([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:en([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:en([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:en([Rt.lights,Rt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};In.physical={uniforms:en([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Br={r:0,b:0,g:0},r1=new ce,td=new Yt;td.set(-1,0,0,0,1,0,0,0,1);function o1(n,t,e,i,s,r){const o=new Gt(0);let a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const M=y.backgroundBlurriness>0;w=t.get(w,M)}return w}function p(y){let w=!1;const M=u(y);M===null?_(o,a):M&&M.isColor&&(_(M,1),w=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,w){const M=u(w);M&&M.isCubeTexture?(c===void 0&&(c=new at(new Bt(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:xs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=le.getTransfer(M.colorSpace)!==_e,(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new at(new sn(2,2),new ri({name:"BackgroundMaterial",uniforms:xs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function _(y,w){y.getRGB(Br,Yu(n)),e.buffers.color.setClear(Br.r,Br.g,Br.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,_(o,a)},render:p,addToRenderList:v,dispose:m}}function a1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(L,U,H,D,z){let V=!1;const P=f(L,D,H,U);r!==P&&(r=P,c(r.object)),V=u(L,D,H,z),V&&p(L,D,H,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(L,U,H,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,U,H,D){const z=D.wireframe===!0;let V=i[U.id];V===void 0&&(V={},i[U.id]=V);const P=L.isInstancedMesh===!0?L.id:0;let k=V[P];k===void 0&&(k={},V[P]=k);let I=k[H.id];I===void 0&&(I={},k[H.id]=I);let W=I[z];return W===void 0&&(W=d(l()),I[z]=W),W}function d(L){const U=[],H=[],D=[];for(let z=0;z<e;z++)U[z]=0,H[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:D,object:L,attributes:{},index:null}}function u(L,U,H,D){const z=r.attributes,V=U.attributes;let P=0;const k=H.getAttributes();for(const I in k)if(k[I].location>=0){const F=z[I];let Z=V[I];if(Z===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function p(L,U,H,D){const z={},V=U.attributes;let P=0;const k=H.getAttributes();for(const I in k)if(k[I].location>=0){let F=V[I];F===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));const Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),z[I]=Z,P++}r.attributes=z,r.attributesNum=P,r.index=D}function v(){const L=r.newAttributes;for(let U=0,H=L.length;U<H;U++)L[U]=0}function _(L){m(L,0)}function m(L,U){const H=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;H[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),z[L]!==U&&(n.vertexAttribDivisor(L,U),z[L]=U)}function y(){const L=r.newAttributes,U=r.enabledAttributes;for(let H=0,D=U.length;H<D;H++)U[H]!==L[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function w(L,U,H,D,z,V,P){P===!0?n.vertexAttribIPointer(L,U,H,z,V):n.vertexAttribPointer(L,U,H,D,z,V)}function M(L,U,H,D){v();const z=D.attributes,V=H.getAttributes(),P=U.defaultAttributeValues;for(const k in V){const I=V[k];if(I.location>=0){let W=z[k];if(W===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){const F=W.normalized,Z=W.itemSize,ot=t.get(W);if(ot===void 0)continue;const X=ot.buffer,nt=ot.type,lt=ot.bytesPerElement,Mt=nt===n.INT||nt===n.UNSIGNED_INT||W.gpuType===Ml;if(W.isInterleavedBufferAttribute){const rt=W.data,Tt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Kt=W.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Pt=0;Pt<I.locationSize;Pt++)m(I.location+Pt,rt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<I.locationSize;Pt++)_(I.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Pt=0;Pt<I.locationSize;Pt++)w(I.location+Pt,Z/I.locationSize,nt,F,Tt*lt,(Kt+Z/I.locationSize*Pt)*lt,Mt)}else{if(W.isInstancedBufferAttribute){for(let rt=0;rt<I.locationSize;rt++)m(I.location+rt,W.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let rt=0;rt<I.locationSize;rt++)_(I.location+rt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let rt=0;rt<I.locationSize;rt++)w(I.location+rt,Z/I.locationSize,nt,F,Z*lt,Z/I.locationSize*rt*lt,Mt)}}else if(P!==void 0){const F=P[k];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(I.location,F);break;case 3:n.vertexAttrib3fv(I.location,F);break;case 4:n.vertexAttrib4fv(I.location,F);break;default:n.vertexAttrib1fv(I.location,F)}}}}y()}function S(){A();for(const L in i){const U=i[L];for(const H in U){const D=U[H];for(const z in D){const V=D[z];for(const P in V)h(V[P].object),delete V[P];delete D[z]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;const U=i[L.id];for(const H in U){const D=U[H];for(const z in D){const V=D[z];for(const P in V)h(V[P].object),delete V[P];delete D[z]}}delete i[L.id]}function g(L){for(const U in i){const H=i[U];for(const D in H){const z=H[D];if(z[L.id]===void 0)continue;const V=z[L.id];for(const P in V)h(V[P].object),delete V[P];delete z[L.id]}}}function x(L){for(const U in i){const H=i[U],D=L.isInstancedMesh===!0?L.id:0,z=H[D];if(z!==void 0){for(const V in z){const P=z[V];for(const k in P)h(P[k].object),delete P[k];delete z[V]}delete H[D],Object.keys(H).length===0&&delete i[U]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:_,disableUnusedAttributes:y}}function l1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Nn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const x=g===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==pn&&g!==An&&!x&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:b}}function h1(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Kn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const p=f.clippingPlanes,v=f.clipIntersection,_=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{const y=r?0:i,w=y*4;let M=m.clippingState||null;l.value=M,M=h(p,d,w,u);for(let S=0;S!==w;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){const v=f!==null?f.length:0;let _=null;if(v!==0){if(_=l.value,p!==!0||_===null){const m=u+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(_===null||_.length<m)&&(_=new Float32Array(m));for(let w=0,M=u;w!==v;++w,M+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}class zl extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ou(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bt(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:cs});r.uniforms.tEquirect.value=e;const o=new at(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=an),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Zc=256,u1=3,d1=20,ed=256,nd=16,f1=3,p1=new N,m1=new Gt;class vs{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rl(1,10,null),this._boxMesh=new at(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=p1}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(m1));const _=new rl(i,s,h);return _.position.copy(a),_.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zc,Au(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Js?this._setSize(t.image.length===0?Zc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Kc(t,!1,!1),i=Math.log2(t)-u1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=_1());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nd);for(let o=0;o<=i;o++){const a=vs.lodToRoughness(o,i);if(o>i-f1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x1());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function Kc(n,t,e){return new zl(n,{minFilter:_i,generateMipmaps:t,type:zn,colorSpace:co,depthBuffer:e})}function hr(n,t,e){return new ri({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Je,blending:cs,depthTest:!1,depthWrite:!1})}function g1(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _1(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x1(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jc(){return hr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qc(){return hr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===Do||u===Io)if(t.has(d)){const p=t.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new zl(p.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,p=u===Do||u===Io,v=u===ds||u===Js;if(p||v){let _=e.get(d);const m=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new vs(n)),_=p?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new vs(n)),_=p?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function a(d,u){return u===Do?d.mapping=ds:u===Io&&(d.mapping=Js),d}function l(d){let u=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&u++;return u===p}function c(d){const u=d.target;u.removeEventListener("dispose",c);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function y1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function M1(n,t,e,i){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const _ in v)t.update(v[_],n.ARRAY_BUFFER)}function f(p){const v=p.index,_=p.attributes.position;let m=0;if(_===void 0)return;const y=v!==null?v.array.length:_.array.length/3-1,w=_.count>=65535?Iu:Du,M=new w(Math.ceil(y/3)*6,1),S=M.array;if(v!==null){const g=v.array;m=v.version;for(let x=0,A=0;x<y;x+=3){const R=g[x+0],L=g[x+1],U=g[x+2];S[A++]=R,S[A++]=L,S[A++]=L,S[A++]=U,S[A++]=U,S[A++]=R}}else{m=_.version;for(let g=0,x=0;g<y;g+=3){const A=g+0,R=g+1,L=g+2;S[x++]=A,S[x++]=R,S[x++]=R,S[x++]=L,S[x++]=L,S[x++]=A}}M.version=m;const b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){const v=r.get(p);if(v){const _=p.index;_!==null&&v.version<_.version&&f(p)}else f(p);return r.get(p)}function u(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function w1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let v=0;for(let _=0;_<u;_++)v+=d[_];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function E1(n,t,e){const i=new WeakMap,s=new Ce;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let R=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var u=R;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let S=a.attributes.position.count*M,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const g=new Float32Array(S*b*4*f),x=new Pu(g,S,b,f);x.type=An,x.needsUpdate=!0;const A=M*4;for(let L=0;L<f;L++){const U=m[L],H=y[L],D=w[L],z=S*b*4*L;for(let V=0;V<U.count;V++){const P=V*A;p===!0&&(s.fromBufferAttribute(U,V),g[z+P+0]=s.x,g[z+P+1]=s.y,g[z+P+2]=s.z,g[z+P+3]=0),v===!0&&(s.fromBufferAttribute(H,V),g[z+P+4]=s.x,g[z+P+5]=s.y,g[z+P+6]=s.z,g[z+P+7]=0),_===!0&&(s.fromBufferAttribute(D,V),g[z+P+8]=s.x,g[z+P+9]=s.y,g[z+P+10]=s.z,g[z+P+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new tt(S,b)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function b1(n,t,e,i,s){let r=new WeakMap;function o(c){const h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const T1={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function A1(n,t,e,i,s,r){const o=new Un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ee;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));const f=new fm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new at(h,f),u=new Zu(-1,1,1,-1,0,1);let p=null,v=null,_=!1,m,y=null,w=[],M=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let g=0;g<w.length;g++){const x=w[g];x.setSize&&x.setSize(S,b)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;const b=o.width,g=o.height;w.length>0&&a===null&&(a=new Un(b,g,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(b,g,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const x=s===!0&&w.some(A=>A.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new ms(b,g),r===!0&&(c.format=xi,c.type=fs)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let A=0;A<w.length;A++){const R=w[A];R.setSize&&R.setSize(b,g),x&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,b){if(_||S.toneMapping===ti&&w.length===0)return!1;if(y=b,b!==null){const g=b.width,x=b.height;(o.width!==g||o.height!==x)&&this.setSize(g,x)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=m,_=!0;let g=o,x=a;for(let A=0;A<w.length;A++){const R=w[A];R.enabled!==!1&&(R.render(S,x,g,b),R.needsSwap!==!1&&(g=x,x=x===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},le.getTransfer(p)===_e&&(f.defines.SRGB_TRANSFER="");const A=T1[v];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(y),S.render(d,u),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const id=new Qe,sd=new ms(1,1),rd=new Fu(1),od=new Pu,ad=new dp,ld=new Ou,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Es(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function To(n,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function C1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function P1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function L1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function D1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;sh.set(i),n.uniformMatrix2fv(this.addr,!1,sh),Ge(e,i)}}function I1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;ih.set(i),n.uniformMatrix3fv(this.addr,!1,ih),Ge(e,i)}}function N1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;nh.set(i),n.uniformMatrix4fv(this.addr,!1,nh),Ge(e,i)}}function U1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function F1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function z1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function B1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function k1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function H1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function G1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Ao(n){return n.version===0&&(n.compareFunction=bu,n.needsUpdate=!0),n}function V1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ao(sd):r=id,e.setTexture2D(t||r,s)}function W1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ad,s)}function X1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ao(rd):r=ld,e.setTextureCube(t||r,s)}function q1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||od,s)}function Y1(n){switch(n){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return I1;case 35676:return N1;case 5124:case 35670:return U1;case 35667:case 35671:return O1;case 35668:case 35672:return F1;case 35669:case 35673:return z1;case 5125:return B1;case 36294:return k1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function j1(n,t){n.uniform1fv(this.addr,t)}function $1(n,t){const e=Es(t,this.size,2);n.uniform2fv(this.addr,e)}function Z1(n,t){const e=Es(t,this.size,3);n.uniform3fv(this.addr,e)}function K1(n,t){const e=Es(t,this.size,4);n.uniform4fv(this.addr,e)}function J1(n,t){const e=Es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Q1(n,t){const e=Es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t_(n,t){const e=Es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e_(n,t){n.uniform1iv(this.addr,t)}function n_(n,t){n.uniform2iv(this.addr,t)}function i_(n,t){n.uniform3iv(this.addr,t)}function s_(n,t){n.uniform4iv(this.addr,t)}function r_(n,t){n.uniform1uiv(this.addr,t)}function o_(n,t){n.uniform2uiv(this.addr,t)}function a_(n,t){n.uniform3uiv(this.addr,t)}function l_(n,t){n.uniform4uiv(this.addr,t)}function c_(n,t,e){const i=this.cache,s=t.length,r=To(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ao(sd):o=id;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h_(n,t,e){const i=this.cache,s=t.length,r=To(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ad,r[o])}function u_(n,t,e){const i=this.cache,s=t.length,r=To(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ao(rd):o=ld;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function d_(n,t,e){const i=this.cache,s=t.length,r=To(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||od,r[o])}function f_(n){switch(n){case 5126:return j1;case 35664:return $1;case 35665:return Z1;case 35666:return K1;case 35674:return J1;case 35675:return Q1;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}class p_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}}class m_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f_(e.type)}}class g_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function rh(n,t){n.seq.push(t),n.map[t.id]=t}function __(n,t,e){const i=n.name,s=i.length;for(oa.lastIndex=0;;){const r=oa.exec(i),o=oa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rh(e,c===void 0?new p_(a,n,t):new m_(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new g_(a),rh(e,f)),e=f}}}class no{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);__(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function oh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const x_=37297;let v_=0;function y_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ah=new Yt;function M_(n){le._getMatrix(ah,le.workingColorSpace,n);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+y_(n.getShaderSource(t),a)}else return r}function w_(n,t){const e=M_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const S_={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[Mo]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function E_(n,t){const e=S_[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new N;function b_(){le.getLuminanceCoefficients(kr);const n=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function A_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function R_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function zs(n){return n!==""}function ch(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(n){return n.replace(C_,P_)}function P_(n,t){const e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return al(e)}const L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(n){return n.replace(L_,D_)}function D_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const I_={[Kr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function N_(n){return I_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U_={[Js]:"ENVMAP_MODE_REFRACTION"};function O_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const F_={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function z_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":F_[n.combine]||"ENVMAP_BLENDING_NONE"}function B_(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=N_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=O_(e),f=z_(e),d=T_(e),u=A_(r),p=s.createProgram();let v,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zs).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(zs).join(`
`),_.length>0&&(_+=`
`)):(v=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),_=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?te.tonemapping_pars_fragment:"",e.toneMapping!==ti?E_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),o=al(o),o=ch(o,e),o=hh(o,e),a=al(a),a=ch(a,e),a=hh(a,e),o=uh(o),a=uh(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=m+v+o,w=m+_+a,M=oh(s,s.VERTEX_SHADER,y),S=oh(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(S)||"",D=L.trim(),z=U.trim(),V=H.trim();let P=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,S);else{const I=lh(s,M,"vertex"),W=lh(s,S,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+I+`
`+W)}else D!==""?kt("WebGLProgram: Program Info Log:",D):(z===""||V==="")&&(k=!1);k&&(R.diagnostics={runnable:P,programLog:D,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:_}})}s.deleteShader(M),s.deleteShader(S),g=new no(s,p),x=R_(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,x_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}let k_=0;class H_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new G_(t),e.set(t,i)),i}}class G_{constructor(t){this.id=k_++,this.code=t,this.usedTimes=0}}function V_(n){return n===Ni||n===oo||n===ao}function W_(n,t,e,i,s,r){const o=new Ll,a=new H_,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,x,A,R,L,U){const H=R.fog,D=L.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||z,V),k=d[g.type];let I=i.precision;g.precision!==null&&(I=i.getMaxPrecision(g.precision),I!==g.precision&&kt("WebGLProgram.getParameters:",g.precision,"not supported, using",I,"instead."));const W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=W!==void 0?W.length:0;let Z=0;D.morphAttributes.position!==void 0&&(Z=1),D.morphAttributes.normal!==void 0&&(Z=2),D.morphAttributes.color!==void 0&&(Z=3);let ot,X,nt,lt;if(k){const At=In[k];ot=At.vertexShader,X=At.fragmentShader}else{ot=g.vertexShader,X=g.fragmentShader;const At=a.getVertexShaderStage(g),ge=a.getFragmentShaderStage(g);a.update(g,At,ge),nt=At.id,lt=ge.id}const Mt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Tt=L.isInstancedMesh===!0,Kt=L.isBatchedMesh===!0,Pt=!!g.map,Vt=!!g.matcap,qt=!!P,it=qt&&P.isPMREMTexture===!0,ct=!!g.aoMap,pt=!!g.lightMap,bt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,$t=!!g.displacementMap,Ut=!!g.emissiveMap,ne=!!g.metalnessMap,ie=!!g.roughnessMap,fe=g.anisotropy>0,G=g.clearcoat>0,Ue=g.diffuseRoughness>0,ee=g.dispersion>0,ve=g.retroreflectivity>0,wt=g.iridescence>0,Le=g.sheen>0,zt=g.transmission>0,Wt=fe&&!!g.anisotropyMap,C=G&&!!g.clearcoatMap,E=G&&!!g.clearcoatNormalMap,Y=G&&!!g.clearcoatRoughnessMap,ht=Ue&&!!g.diffuseRoughnessMap,st=wt&&!!g.iridescenceMap,mt=wt&&!!g.iridescenceThicknessMap,St=Le&&!!g.sheenColorMap,J=Le&&!!g.sheenRoughnessMap,Q=!!g.specularMap,_t=!!g.specularColorMap,O=!!g.specularIntensityMap,et=zt&&!!g.transmissionMap,K=zt&&!!g.thicknessMap,xt=!!g.gradientMap,dt=!!g.alphaMap,gt=g.alphaTest>0,Ot=!!g.alphaHash,Qt=!!g.extensions;let ut=ti;g.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ut=n.toneMapping);const Ft=it?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Jt={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:ot,fragmentShader:X,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:I,batching:Kt,batchingColor:Kt&&L._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&L.instanceColor!==null,instancingMorph:Tt&&L.morphTexture!==null,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pt,matcap:Vt,envMap:qt,envMapMode:qt&&P.mapping,envMapPMREM:it,envMapMaxLod:it?Ft.length-1:null,envMapSize:it?Ft[0].width:null,aoMap:ct,lightMap:pt,bumpMap:bt,normalMap:vt,displacementMap:$t,emissiveMap:Ut,normalMapObjectSpace:vt&&g.normalMapType===Nf,normalMapTangentSpace:vt&&g.normalMapType===lo,packedNormalMap:vt&&g.normalMapType===lo&&V_(g.normalMap.format),metalnessMap:ne,roughnessMap:ie,anisotropy:fe,anisotropyMap:Wt,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:Ue,diffuseRoughnessMap:ht,dispersion:ee,retroreflection:ve,iridescence:wt,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:Le,sheenColorMap:St,sheenRoughnessMap:J,specularMap:Q,specularColorMap:_t,specularIntensityMap:O,transmission:zt,transmissionMap:et,thicknessMap:K,gradientMap:xt,opaque:g.transparent===!1&&g.blending===Gs&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:Ot,combine:g.combine,mapUv:Pt&&u(g.map.channel),aoMapUv:ct&&u(g.aoMap.channel),lightMapUv:pt&&u(g.lightMap.channel),bumpMapUv:bt&&u(g.bumpMap.channel),normalMapUv:vt&&u(g.normalMap.channel),displacementMapUv:$t&&u(g.displacementMap.channel),emissiveMapUv:Ut&&u(g.emissiveMap.channel),metalnessMapUv:ne&&u(g.metalnessMap.channel),roughnessMapUv:ie&&u(g.roughnessMap.channel),anisotropyMapUv:Wt&&u(g.anisotropyMap.channel),clearcoatMapUv:C&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(g.sheenRoughnessMap.channel),specularMapUv:Q&&u(g.specularMap.channel),specularColorMapUv:_t&&u(g.specularColorMap.channel),specularIntensityMapUv:O&&u(g.specularIntensityMap.channel),transmissionMapUv:et&&u(g.transmissionMap.channel),thicknessMapUv:K&&u(g.thicknessMap.channel),alphaMapUv:dt&&u(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||fe),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Pt||dt),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Z,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:U.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Pt&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:Ut&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Te,flipSided:g.side===Je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function v(g){const x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(const A in g.defines)x.push(A),x.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(_(x,g),m(x,g),x.push(n.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function _(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function m(g,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){const x=d[g.type];let A;if(x){const R=In[x];A=hm.clone(R.uniforms)}else A=g.uniforms;return A}function w(g,x){let A=h.get(x);return A!==void 0?++A.usedTimes:(A=new B_(n,x,g,s),c.push(A),h.set(x,A)),A}function M(g){if(--g.usedTimes===0){const x=c.indexOf(g);c[x]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function X_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function fh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ph(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,v,_,m){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:_,group:m},n[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=_,y.group=m),t++,y}function l(d,u,p,v,_,m,y){y.reversedDepth===!0&&(_=-_);const w=a(d,u,p,v,_,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,u,p,v,_,m){const y=a(d,u,p,v,_,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||q_),i.length>1&&i.sort(u||fh),s.length>1&&s.sort(u||fh)}function f(){for(let d=t,u=n.length;d<u;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Y_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new ph,n.set(i,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function j_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Gt};break;case"SpotLight":e={position:new N,direction:new N,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function $_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Z_=0;function K_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function J_(n){const t=new j_,e=$_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new ce,o=new ce;function a(c){let h=0,f=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,p=0,v=0,_=0,m=0,y=0,w=0,M=0,S=0,b=0,g=0,x=0,A=0,R=0;c.sort(K_);for(let U=0,H=c.length;U<H;U++){const D=c[U],z=D.color,V=D.intensity,P=D.distance;let k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ni?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*V,f+=z.g*V,d+=z.b*V;else if(D.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(D.sh.coefficients[I],V);R++}else if(D.isSunLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=k;const Z=W.getViewportCount();for(let ot=0;ot<Z;ot++)i.sunShadowMatrix[v+ot]=W.getMatrix(ot),i.sunShadowCascade[v+ot]=W._cascadeData[ot];v+=Z,p++}i.sun[u]=I,u++}else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,i.directionalShadow[_]=F,i.directionalShadowMap[_]=k,i.directionalShadowMatrix[_]=D.shadow.matrix,S++}i.directional[_]=I,_++}else if(D.isSpotLight){const I=t.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(z).multiplyScalar(V),I.distance=P,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,i.spot[y]=I;const W=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,W.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[y]=W.matrix,D.castShadow){const F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=k,g++}y++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(z).multiplyScalar(V),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=I,w++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=I,m++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(V),I.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[M]=I,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const L=i.hash;(L.sunLength!==u||L.directionalLength!==_||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==w||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==g||L.numSpotMaps!==x||L.numLightProbes!==R)&&(i.sun.length=u,i.directional.length=_,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+x-A,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.sunLength=u,L.directionalLength=_,L.pointLength=m,L.spotLength=y,L.rectAreaLength=w,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=g,L.numSpotMaps=x,L.numLightProbes=R,i.version=Z_++)}function l(c,h){let f=0,d=0,u=0,p=0,v=0,_=0;const m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){const M=c[y];if(M.isSunLight){const S=i.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(M.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function mh(n){const t=new J_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q_(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mh(n),t.set(s,[a])):r>=o.length?(a=new mh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ix=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],gh=new ce,Ds=new N,aa=new N;function sx(n,t,e){let i=new er;const s=new tt,r=new tt,o=new Ce,a=new mm,l=new gm,c={},h=e.maxTextureSize,f={[Mi]:Je,[Je]:Mi,[Te]:Te},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const p=new Ee;p.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new at(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(b,g,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===uf&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);const A=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(cs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=m!==this.type;H&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=b.length;D<z;D++){const V=b[D],P=V.shadow;if(P===void 0){kt("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));const I=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=I,P.map===null||H===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Os){if(V.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Un(s.x,s.y,{format:Ni,type:zn,minFilter:an,magFilter:an,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new ms(s.x,s.y,An),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=wi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ye,P.map.depthTexture.magFilter=Ye}else V.isPointLight?(P.map=new zl(s.x),P.map.depthTexture=new Fu(s.x,Fn)):(P.map=new Un(s.x,s.y),P.map.depthTexture=new ms(s.x,s.y,Fn)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=wi,this.type===Kr?(P.map.depthTexture.compareFunction=I?Eu:Su,P.map.depthTexture.minFilter=an,P.map.depthTexture.magFilter=an):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ye,P.map.depthTexture.magFilter=Ye);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);const W=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,x);const F=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:x.layers;for(let Z=0;Z<W;Z++){const ot=P.getCamera(Z);if(V.isPointLight){const X=P.camera,nt=P.matrix,lt=V.distance||X.far;lt!==X.far&&(X.far=lt,X.updateProjectionMatrix()),Ds.setFromMatrixPosition(V.matrixWorld),X.position.copy(Ds),aa.copy(X.position),aa.add(nx[Z]),X.up.copy(ix[Z]),X.lookAt(aa),X.updateMatrixWorld(),nt.makeTranslation(-Ds.x,-Ds.y,-Ds.z),gh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),P._frustum.setFromProjectionMatrix(gh,X.coordinateSystem,X.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(P.map),n.clear());const X=P.getViewport(Z);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(o)}i=P.getFrustum(Z),M(g,x,ot,V,F,this.type)}P.isPointLightShadow!==!0&&this.type===Os&&y(P,x),P.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(A,R,L)};function y(b,g){const x=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:Ni,type:zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,x,d,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,x,u,v,null)}function w(b,g,x,A){let R=null;const L=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=x.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const U=R.uuid,H=g.uuid;let D=c[U];D===void 0&&(D={},c[U]=D);let z=D[H];z===void 0&&(z=R.clone(),D[H]=z,g.addEventListener("dispose",S)),R=z}if(R.visible=g.visible,R.wireframe=g.wireframe,A===Os?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=x}return R}function M(b,g,x,A,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Os)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const D=t.update(b),z=b.material;if(Array.isArray(z)){const V=D.groups;for(let P=0,k=V.length;P<k;P++){const I=V[P],W=z[I.materialIndex];if(W&&W.visible){const F=w(b,W,A,L);b.onBeforeShadow(n,b,g,x,D,F,I),n.renderBufferDirect(x,null,D,F,b,I),b.onAfterShadow(n,b,g,x,D,F,I)}}}else if(z.visible){const V=w(b,z,A,L);b.onBeforeShadow(n,b,g,x,D,V,null),n.renderBufferDirect(x,null,D,V,b,null),b.onAfterShadow(n,b,g,x,D,V,null)}}const H=b.children;for(let D=0,z=H.length;D<z;D++)M(H[D],g,x,A,R,L)}function S(b){b.target.removeEventListener("dispose",S);for(const x in c){const A=c[x],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function rx(n,t){function e(){let O=!1;const et=new Ce;let K=null;const xt=new Ce(0,0,0,0);return{setMask:function(dt){K!==dt&&!O&&(n.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){O=dt},setClear:function(dt,gt,Ot,Qt,ut){ut===!0&&(dt*=Qt,gt*=Qt,Ot*=Qt),et.set(dt,gt,Ot,Qt),xt.equals(et)===!1&&(n.clearColor(dt,gt,Ot,Qt),xt.copy(et))},reset:function(){O=!1,K=null,xt.set(-1,0,0,0)}}}function i(){let O=!1,et=!1,K=null,xt=null,dt=null;return{setReversed:function(gt){if(et!==gt){const Ot=t.get("EXT_clip_control");gt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),et=gt;const Qt=dt;dt=null,this.setClear(Qt)}},getReversed:function(){return et},setTest:function(gt){gt?rt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(gt){K!==gt&&!O&&(n.depthMask(gt),K=gt)},setFunc:function(gt){if(et&&(gt=Xf[gt]),xt!==gt){switch(gt){case _a:n.depthFunc(n.NEVER);break;case xa:n.depthFunc(n.ALWAYS);break;case va:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case ya:n.depthFunc(n.EQUAL);break;case Ma:n.depthFunc(n.GEQUAL);break;case wa:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=gt}},setLocked:function(gt){O=gt},setClear:function(gt){dt!==gt&&(dt=gt,et&&(gt=1-gt),n.clearDepth(gt))},reset:function(){O=!1,K=null,xt=null,dt=null,et=!1}}}function s(){let O=!1,et=null,K=null,xt=null,dt=null,gt=null,Ot=null,Qt=null,ut=null;return{setTest:function(Ft){O||(Ft?rt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Ft){et!==Ft&&!O&&(n.stencilMask(Ft),et=Ft)},setFunc:function(Ft,Jt,At){(K!==Ft||xt!==Jt||dt!==At)&&(n.stencilFunc(Ft,Jt,At),K=Ft,xt=Jt,dt=At)},setOp:function(Ft,Jt,At){(gt!==Ft||Ot!==Jt||Qt!==At)&&(n.stencilOp(Ft,Jt,At),gt=Ft,Ot=Jt,Qt=At)},setLocked:function(Ft){O=Ft},setClear:function(Ft){ut!==Ft&&(n.clearStencil(Ft),ut=Ft)},reset:function(){O=!1,et=null,K=null,xt=null,dt=null,gt=null,Ot=null,Qt=null,ut=null}}}const r=new e,o=new i,a=new s;let l={};const c=new WeakMap;let h={},f={},d={},u=new WeakMap,p=[],v=null,_=!1,m=null,y=null,w=null,M=null,S=null,b=null,g=null,x=new Gt(0,0,0),A=0,R=!1,L=null,U=null,H=null,D=null,z=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,k=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=k>=1):I.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=k>=2);let W=null,F={};const Z=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),X=new Ce().fromArray(Z),nt=new Ce().fromArray(ot);function lt(O,et,K,xt){const dt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(O,gt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<K;Ot++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(et+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return gt}const Mt={};Mt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(Ks),bt(!1),vt(cc),rt(n.CULL_FACE),ct(cs);function rt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Tt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Kt(O,et){return d[O]!==et?(n.bindFramebuffer(O,et),d[O]=et,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=et),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Pt(O,et){let K=p,xt=!1;if(O){K=u.get(et),K===void 0&&(K=[],u.set(et,K));const dt=O.textures;if(K.length!==dt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ot=dt.length;gt<Ot;gt++)K[gt]=n.COLOR_ATTACHMENT0+gt;K.length=dt.length,xt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,xt=!0);xt&&n.drawBuffers(K)}function Vt(O){return v!==O?(n.useProgram(O),v=O,!0):!1}const qt={[rs]:n.FUNC_ADD,[ff]:n.FUNC_SUBTRACT,[pf]:n.FUNC_REVERSE_SUBTRACT};qt[mf]=n.MIN,qt[gf]=n.MAX;const it={[_f]:n.ZERO,[xf]:n.ONE,[vf]:n.SRC_COLOR,[lu]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[Sf]:n.DST_COLOR,[Mf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[cu]:n.ONE_MINUS_SRC_ALPHA,[Ef]:n.ONE_MINUS_DST_COLOR,[wf]:n.ONE_MINUS_DST_ALPHA,[Tf]:n.CONSTANT_COLOR,[Af]:n.ONE_MINUS_CONSTANT_COLOR,[Rf]:n.CONSTANT_ALPHA,[Cf]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(O,et,K,xt,dt,gt,Ot,Qt,ut,Ft){if(O===cs){_===!0&&(Tt(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),O!==df){if(O!==m||Ft!==R){if((y!==rs||S!==rs)&&(n.blendEquation(n.FUNC_ADD),y=rs,S=rs),Ft)switch(O){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",O);break}else switch(O){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uc:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",O);break}w=null,M=null,b=null,g=null,x.set(0,0,0),A=0,m=O,R=Ft}return}dt=dt||et,gt=gt||K,Ot=Ot||xt,(et!==y||dt!==S)&&(n.blendEquationSeparate(qt[et],qt[dt]),y=et,S=dt),(K!==w||xt!==M||gt!==b||Ot!==g)&&(n.blendFuncSeparate(it[K],it[xt],it[gt],it[Ot]),w=K,M=xt,b=gt,g=Ot),(Qt.equals(x)===!1||ut!==A)&&(n.blendColor(Qt.r,Qt.g,Qt.b,ut),x.copy(Qt),A=ut),m=O,R=!1}function pt(O,et){O.side===Te?Tt(n.CULL_FACE):rt(n.CULL_FACE);let K=O.side===Je;et&&(K=!K),bt(K),O.blending===Gs&&O.transparent===!1?ct(cs):ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const xt=O.stencilWrite;a.setTest(xt),xt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(O){L!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),L=O)}function vt(O){O!==cf?(rt(n.CULL_FACE),O!==U&&(O===cc?n.cullFace(n.BACK):O===hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),U=O}function $t(O){O!==H&&(P&&n.lineWidth(O),H=O)}function Ut(O,et,K){O?(rt(n.POLYGON_OFFSET_FILL),(D!==et||z!==K)&&(D=et,z=K,o.getReversed()&&(et=-et,K=-K),n.polygonOffset(et,K))):Tt(n.POLYGON_OFFSET_FILL)}function ne(O){O?rt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function ie(O){O===void 0&&(O=n.TEXTURE0+V-1),W!==O&&(n.activeTexture(O),W=O)}function fe(O,et,K){K===void 0&&(W===null?K=n.TEXTURE0+V-1:K=W);let xt=F[K];xt===void 0&&(xt={type:void 0,texture:void 0},F[K]=xt),(xt.type!==O||xt.texture!==et)&&(W!==K&&(n.activeTexture(K),W=K),n.bindTexture(O,et||Mt[O]),xt.type=O,xt.texture=et)}function G(){const O=F[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function ee(){try{n.compressedTexImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function ve(){try{n.texSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function wt(){try{n.texSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Le(){try{n.compressedTexSubImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function Wt(){try{n.texStorage2D(...arguments)}catch(O){de("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){de("WebGLState:",O)}}function E(){try{n.texImage2D(...arguments)}catch(O){de("WebGLState:",O)}}function Y(){try{n.texImage3D(...arguments)}catch(O){de("WebGLState:",O)}}function ht(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function st(O,et){f[O]!==et&&(n.pixelStorei(O,et),f[O]=et)}function mt(O){X.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function St(O){nt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),nt.copy(O))}function J(O,et){let K=c.get(et);K===void 0&&(K=new WeakMap,c.set(et,K));let xt=K.get(O);xt===void 0&&(xt=n.getUniformBlockIndex(et,O.name),n.uniformBlockBinding(et,xt,xt),K.set(O,xt))}function Q(O,et,K){const dt=c.get(et).get(O);l[dt]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,K),l[dt]=K)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,F={},d={},l={},u=new WeakMap,p=[],v=null,_=!1,m=null,y=null,w=null,M=null,S=null,b=null,g=null,x=new Gt(0,0,0),A=0,R=!1,L=null,U=null,H=null,D=null,z=null,X.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Tt,bindFramebuffer:Kt,drawBuffers:Pt,useProgram:Vt,setBlending:ct,setMaterial:pt,setFlipSided:bt,setCullFace:vt,setLineWidth:$t,setPolygonOffset:Ut,setScissorTest:ne,activeTexture:ie,bindTexture:fe,unbindTexture:G,compressedTexImage2D:Ue,compressedTexImage3D:ee,texImage2D:E,texImage3D:Y,pixelStorei:st,getParameter:ht,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Wt,texStorage3D:C,texSubImage2D:ve,texSubImage3D:wt,compressedTexSubImage2D:Le,compressedTexSubImage3D:zt,scissor:mt,viewport:St,reset:_t}}function ox(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,f=new Set;let d;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return _?new OffscreenCanvas(C,E):uo("canvas")}function y(C,E,Y){let ht=1;const st=Wt(C);if((st.width>Y||st.height>Y)&&(ht=Y/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const mt=Math.floor(ht*st.width),St=Math.floor(ht*st.height);d===void 0&&(d=m(mt,St));const J=E?m(mt,St):d;return J.width=mt,J.height=St,J.getContext("2d").drawImage(C,0,0,mt,St),kt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+St+")."),J}else return"data"in C&&kt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function w(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,E,Y,ht,st,mt=!1){if(C!==null){if(n[C]!==void 0)return n[C];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===n.RED&&(Y===n.FLOAT&&(J=n.R32F),Y===n.HALF_FLOAT&&(J=n.R16F),Y===n.UNSIGNED_BYTE&&(J=n.R8),Y===n.UNSIGNED_SHORT&&St&&(J=St.R16_EXT),Y===n.SHORT&&St&&(J=St.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.R8UI),Y===n.UNSIGNED_SHORT&&(J=n.R16UI),Y===n.UNSIGNED_INT&&(J=n.R32UI),Y===n.BYTE&&(J=n.R8I),Y===n.SHORT&&(J=n.R16I),Y===n.INT&&(J=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(J=n.RG32F),Y===n.HALF_FLOAT&&(J=n.RG16F),Y===n.UNSIGNED_BYTE&&(J=n.RG8),Y===n.UNSIGNED_SHORT&&St&&(J=St.RG16_EXT),Y===n.SHORT&&St&&(J=St.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.RG8UI),Y===n.UNSIGNED_SHORT&&(J=n.RG16UI),Y===n.UNSIGNED_INT&&(J=n.RG32UI),Y===n.BYTE&&(J=n.RG8I),Y===n.SHORT&&(J=n.RG16I),Y===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(J=n.RGB16UI),Y===n.UNSIGNED_INT&&(J=n.RGB32UI),Y===n.BYTE&&(J=n.RGB8I),Y===n.SHORT&&(J=n.RGB16I),Y===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),Y===n.UNSIGNED_INT&&(J=n.RGBA32UI),Y===n.BYTE&&(J=n.RGBA8I),Y===n.SHORT&&(J=n.RGBA16I),Y===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(Y===n.UNSIGNED_SHORT&&St&&(J=St.RGB16_EXT),Y===n.SHORT&&St&&(J=St.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){const Q=mt?ho:le.getTransfer(st);Y===n.FLOAT&&(J=n.RGBA32F),Y===n.HALF_FLOAT&&(J=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(J=Q===_e?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&St&&(J=St.RGBA16_EXT),Y===n.SHORT&&St&&(J=St.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(C,E){let Y;return C?E===null||E===Fn||E===fs?Y=n.DEPTH24_STENCIL8:E===An?Y=n.DEPTH32F_STENCIL8:E===Qs&&(Y=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fn||E===fs?Y=n.DEPTH_COMPONENT24:E===An?Y=n.DEPTH_COMPONENT32F:E===Qs&&(Y=n.DEPTH_COMPONENT16),Y}function x(C,E){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){const E=new WeakRef(C);i.get(C).__ref=E,p.add(E),v.register(C,E,E)}function R(C){const E=i.get(C).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(C){H(C.target)}function U(C){D(C.target)}function H(C){C.removeEventListener("dispose",L),R(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",U),R(C),k(C)}function z(){for(const C of p){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):H(E))}p.clear(),f.clear()}function V(C){const E=i.get(C);if(E.__webglInit===void 0)return;const Y=C.source,ht=u.get(Y);if(ht){const st=ht[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&P(C),Object.keys(ht).length===0&&u.delete(Y)}i.remove(C)}function P(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const Y=C.source,ht=u.get(Y);delete ht[E.__cacheKey],o.memory.textures--}function k(C){const E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Y=C.depthTexture;if(Y&&Y.renderTarget===C&&H(Y),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let mt=0;mt<E.__webglFramebuffer[st].length;mt++)n.deleteFramebuffer(E.__webglFramebuffer[st][mt]);else n.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)n.deleteFramebuffer(E.__webglFramebuffer[st]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ht=C.textures;for(let st=0,mt=ht.length;st<mt;st++){const St=i.get(ht[st]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),o.memory.textures--),i.remove(ht[st])}i.remove(C)}let I=0;function W(){I=0}function F(){return I}function Z(C){I=C}function ot(){const C=I;return C>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function X(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function nt(C,E){const Y=i.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){const ht=C.image;if(ht===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(Y,C,E);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function lt(C,E){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){pt(Y,C,E);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function Mt(C,E){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){pt(Y,C,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function rt(C,E){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){bt(Y,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}const Tt={[Mn]:n.REPEAT,[nn]:n.CLAMP_TO_EDGE,[Ea]:n.MIRRORED_REPEAT},Kt={[Ye]:n.NEAREST,[Df]:n.NEAREST_MIPMAP_NEAREST,[gr]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},Pt={[Of]:n.NEVER,[bu]:n.ALWAYS,[Ff]:n.LESS,[Su]:n.LEQUAL,[zf]:n.EQUAL,[Eu]:n.GEQUAL,[Bf]:n.GREATER,[kf]:n.NOTEQUAL};function Vt(C,E){if(E.type===An&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===an||E.magFilter===No||E.magFilter===gr||E.magFilter===_i||E.minFilter===an||E.minFilter===No||E.minFilter===gr||E.minFilter===_i)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Tt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Tt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Tt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Kt[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Kt[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ye||E.minFilter!==gr&&E.minFilter!==_i||E.type===An&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function qt(C,E){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),A(E));const ht=E.source;let st=u.get(ht);st===void 0&&(st={},u.set(ht,st));const mt=X(E);if(mt!==C.__cacheKey){st[mt]===void 0&&(st[mt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),st[mt].usedTimes++;const St=st[C.__cacheKey];St!==void 0&&(st[C.__cacheKey].usedTimes--,St.usedTimes===0&&P(E)),C.__cacheKey=mt,C.__webglTexture=st[mt].texture}return Y}function it(C,E,Y){return Math.floor(Math.floor(C/Y)/E)}function ct(C,E,Y,ht){const mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,ht,E.data);else{mt.sort((O,et)=>O.start-et.start);let St=0;for(let O=1;O<mt.length;O++){const et=mt[St],K=mt[O],xt=et.start+et.count,dt=it(K.start,E.width,4),gt=it(et.start,E.width,4);K.start<=xt+1&&dt===gt&&it(K.start+K.count-1,E.width,4)===dt?et.count=Math.max(et.count,K.start+K.count-et.start):(++St,mt[St]=K)}mt.length=St+1;const J=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let O=0,et=mt.length;O<et;O++){const K=mt[O],xt=Math.floor(K.start/4),dt=Math.ceil(K.count/4),gt=xt%E.width,Ot=Math.floor(xt/E.width),Qt=dt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,gt,Ot,Qt,ut,Y,ht,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function pt(C,E,Y){let ht=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=n.TEXTURE_3D);const st=qt(C,E),mt=E.source;e.bindTexture(ht,C.__webglTexture,n.TEXTURE0+Y);const St=i.get(mt);if(mt.version!==St.__version||st===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ut=le.getPrimaries(le.workingColorSpace),Ft=E.colorSpace===mi?null:le.getPrimaries(E.colorSpace),Jt=E.colorSpace===mi||ut===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=y(E.image,!1,s.maxTextureSize);Q=zt(E,Q);const _t=r.convert(E.format,E.colorSpace),O=r.convert(E.type);let et=b(E.internalFormat,_t,O,E.normalized,E.colorSpace,E.isVideoTexture);Vt(ht,E);let K;const xt=E.mipmaps,dt=E.isVideoTexture!==!0,gt=St.__version===void 0||st===!0,Ot=mt.dataReady,Qt=x(E,Q);if(E.isDepthTexture)et=g(E.format===xi,E.type),gt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,_t,O,null));else if(E.isDataTexture)if(xt.length>0){dt&&gt&&e.texStorage2D(n.TEXTURE_2D,Qt,et,xt[0].width,xt[0].height);for(let ut=0,Ft=xt.length;ut<Ft;ut++)K=xt[ut],dt?Ot&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,K.width,K.height,_t,O,K.data):e.texImage2D(n.TEXTURE_2D,ut,et,K.width,K.height,0,_t,O,K.data);E.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(n.TEXTURE_2D,Qt,et,Q.width,Q.height),Ot&&ct(E,Q,_t,O)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,_t,O,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,et,xt[0].width,xt[0].height,Q.depth);for(let ut=0,Ft=xt.length;ut<Ft;ut++)if(K=xt[ut],E.format!==Nn)if(_t!==null)if(dt){if(Ot)if(E.layerUpdates.size>0){const Jt=$c(K.width,K.height,E.format,E.type);for(const At of E.layerUpdates){const ge=K.data.subarray(At*Jt/K.data.BYTES_PER_ELEMENT,(At+1)*Jt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,At,K.width,K.height,1,_t,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,Q.depth,_t,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,et,K.width,K.height,Q.depth,0,K.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,Q.depth,_t,O,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,et,K.width,K.height,Q.depth,0,_t,O,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(n.TEXTURE_2D,Qt,et,xt[0].width,xt[0].height);for(let ut=0,Ft=xt.length;ut<Ft;ut++)K=xt[ut],E.format!==Nn?_t!==null?dt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,K.width,K.height,_t,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,et,K.width,K.height,0,K.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Ot&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,K.width,K.height,_t,O,K.data):e.texImage2D(n.TEXTURE_2D,ut,et,K.width,K.height,0,_t,O,K.data)}else if(E.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,et,Q.width,Q.height,Q.depth),Ot)if(E.layerUpdates.size>0){const ut=$c(Q.width,Q.height,E.format,E.type);for(const Ft of E.layerUpdates){const Jt=Q.data.subarray(Ft*ut/Q.data.BYTES_PER_ELEMENT,(Ft+1)*ut/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,Q.width,Q.height,1,_t,O,Jt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,O,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,_t,O,Q.data);else if(E.isData3DTexture)dt?(gt&&e.texStorage3D(n.TEXTURE_3D,Qt,et,Q.width,Q.height,Q.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,O,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,_t,O,Q.data);else if(E.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(n.TEXTURE_2D,Qt,et,Q.width,Q.height);else{let ut=Q.width,Ft=Q.height;for(let Jt=0;Jt<Qt;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,et,ut,Ft,0,_t,O,null),ut>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const ut=n.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),Q.parentNode!==ut){ut.appendChild(Q),f.add(E),ut.onpaint=Ft=>{const Jt=Ft.changedElements;for(const At of f)Jt.includes(At.image)&&(At.needsUpdate=!0)},ut.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const Jt=n.RGBA,At=n.RGBA,ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Jt,At,ge,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(dt&&gt){const ut=Wt(xt[0]);e.texStorage2D(n.TEXTURE_2D,Qt,et,ut.width,ut.height)}for(let ut=0,Ft=xt.length;ut<Ft;ut++)K=xt[ut],dt?Ot&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,_t,O,K):e.texImage2D(n.TEXTURE_2D,ut,et,_t,O,K);E.generateMipmaps=!1}else if(dt){if(gt){const ut=Wt(Q);e.texStorage2D(n.TEXTURE_2D,Qt,et,ut.width,ut.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,O,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,_t,O,Q);w(E)&&E.mipmapsAutoUpdate===!0&&M(ht),St.__version=mt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function bt(C,E,Y){if(E.image.length!==6)return;const ht=qt(C,E),st=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);const mt=i.get(st);if(st.version!==mt.__version||ht===!0){e.activeTexture(n.TEXTURE0+Y);const St=le.getPrimaries(le.workingColorSpace),J=E.colorSpace===mi?null:le.getPrimaries(E.colorSpace),Q=E.colorSpace===mi||St===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const _t=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,et=[];for(let At=0;At<6;At++)!_t&&!O?et[At]=y(E.image[At],!0,s.maxCubemapSize):et[At]=O?E.image[At].image:E.image[At],et[At]=zt(E,et[At]);const K=et[0],xt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type);let gt=b(E.internalFormat,xt,dt,E.normalized,E.colorSpace);const Ot=E.isVideoTexture!==!0,Qt=mt.__version===void 0||ht===!0,ut=st.dataReady;let Ft=x(E,K);Vt(n.TEXTURE_CUBE_MAP,E);let Jt;if(E.isDepthTexture){if(gt=g(E.format===xi,E.type),Qt)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,gt,K.width,K.height,0,xt,dt,null)}else if(_t){Ot&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,gt,K.width,K.height);for(let At=0;At<6;At++){Jt=et[At].mipmaps;for(let ge=0;ge<Jt.length;ge++){const Ve=Jt[ge];E.format!==Nn?xt!==null?Ot?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,0,0,Ve.width,Ve.height,xt,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,gt,Ve.width,Ve.height,0,Ve.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,0,0,Ve.width,Ve.height,xt,dt,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,gt,Ve.width,Ve.height,0,xt,dt,Ve.data)}}}else{if(Jt=E.mipmaps,Ot&&Qt){Jt.length>0&&Ft++;const At=Wt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,gt,At.width,At.height)}for(let At=0;At<6;At++)if(O){Ot?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,et[At].width,et[At].height,xt,dt,et[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,gt,et[At].width,et[At].height,0,xt,dt,et[At].data);for(let ge=0;ge<Jt.length;ge++){const oi=Jt[ge].image[At].image;Ot?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,0,0,oi.width,oi.height,xt,dt,oi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,gt,oi.width,oi.height,0,xt,dt,oi.data)}}else{Ot?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xt,dt,et[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,gt,xt,dt,et[At]);for(let ge=0;ge<Jt.length;ge++){const Ve=Jt[ge];Ot?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,0,0,xt,dt,Ve.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,gt,xt,dt,Ve.image[At])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),mt.__version=st.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function vt(C,E,Y,ht,st,mt){const St=r.convert(Y.format,Y.colorSpace),J=r.convert(Y.type),Q=b(Y.internalFormat,St,J,Y.normalized,Y.colorSpace),_t=i.get(E),O=i.get(Y);if(O.__renderTarget=E,!_t.__hasExternalTextures){const et=Math.max(1,E.width>>mt),K=Math.max(1,E.height>>mt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,Q,et,K,E.depth,0,St,J,null):e.texImage2D(st,mt,Q,et,K,0,St,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),wt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,st,O.__webglTexture,0,ve(E)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,st,O.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(C,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const ht=E.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,mt=g(E.stencilBuffer,st),St=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(E),mt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(E),mt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,mt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,C)}else{const ht=E.textures;for(let st=0;st<ht.length;st++){const mt=ht[st],St=r.convert(mt.format,mt.colorSpace),J=r.convert(mt.type),Q=b(mt.internalFormat,St,J,mt.normalized,mt.colorSpace);wt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(E),Q,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(C,E,Y){const ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=i.get(E.depthTexture);st.__renderTarget=E;const mt=ht?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||mt.width!==E.width||mt.height!==E.height)&&(mt.width=E.width,mt.height=E.height,E.depthTexture.needsUpdate=!0),ht?rt(E.depthTexture,0):nt(E.depthTexture,0);const St=st.__webglTexture,J=ve(E),Q=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,_t=E.depthTexture.format===xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===wi)wt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,St,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,St,0);else if(E.depthTexture.format===xi)wt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,St,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(C){const E=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const ht=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ht}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let ht=0;ht<6;ht++)Ut(E.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?Ut(E.__webglFramebuffer[0],C,0):Ut(E.__webglFramebuffer,C,0);else if(Y){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=n.createRenderbuffer(),$t(E.__webglDepthbuffer[ht],C,!1);else{const st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),$t(E.__webglDepthbuffer,C,!1);else{const st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(C,E,Y){const ht=i.get(C);E!==void 0&&vt(ht.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ne(C)}function fe(C){const E=C.texture,Y=i.get(C),ht=i.get(E);C.addEventListener("dispose",U),A(C);const st=C.textures,mt=C.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=E.version,o.memory.textures++),mt){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let Q=0;Q<E.mipmaps.length;Q++)Y.__webglFramebuffer[J][Q]=n.createFramebuffer()}else Y.__webglFramebuffer[J]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)Y.__webglFramebuffer[J]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(St)for(let J=0,Q=st.length;J<Q;J++){const _t=i.get(st[J]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&wt(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<st.length;J++){const Q=st[J];Y.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);const _t=r.convert(Q.format,Q.colorSpace),O=r.convert(Q.type),et=b(Q.internalFormat,_t,O,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=ve(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)vt(Y.__webglFramebuffer[J][Q],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else vt(Y.__webglFramebuffer[J],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let J=0,Q=st.length;J<Q;J++){const _t=st[J],O=i.get(_t);let et=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,O.__webglTexture),Vt(et,_t),vt(Y.__webglFramebuffer,C,_t,n.COLOR_ATTACHMENT0+J,et,0),w(_t)&&M(et)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,ht.__webglTexture),Vt(J,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)vt(Y.__webglFramebuffer[Q],C,E,n.COLOR_ATTACHMENT0,J,Q);else vt(Y.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,J,0);w(E)?M(J):E.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ne(C)}function G(C){const E=C.textures;for(let Y=0,ht=E.length;Y<ht;Y++){const st=E[Y];if(w(st)&&st.mipmapsAutoUpdate===!0){const mt=S(C),St=i.get(st).__webglTexture;e.bindTexture(mt,St),M(mt),e.unbindTexture()}}}const Ue=[];function ee(C){if(C.samples>0){if(wt(C)===!1){const E=C.textures,Y=C.width,ht=C.height;let st=n.COLOR_BUFFER_BIT;const mt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(C),J=E.length>1;if(J)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const O=i.get(E[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,st,n.NEAREST),l===!0&&(Ue.length=0,Ue.push(n.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ue.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const O=i.get(E[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function wt(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(C){const E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function zt(C,E){const Y=C.colorSpace,ht=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==co&&Y!==mi&&(le.getTransfer(Y)===_e?(ht!==Nn||st!==pn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",Y)),E}function Wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=W,this.getTextureUnits=F,this.setTextureUnits=Z,this.setTexture2D=nt,this.setTexture2DArray=lt,this.setTexture3D=Mt,this.setTextureCube=rt,this.rebindTextures=ie,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=wt,this.dispose=z}function ax(n,t){function e(i,s=mi){let r;const o=le.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return n.BYTE;if(i===xu)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===Fn)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===wu)return n.RGB;if(i===Nn)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===xi)return n.DEPTH_STENCIL;if(i===El)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===Ni)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===Al)return n.RGBA_INTEGER;if(i===Jr||i===Qr||i===to||i===eo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ba||i===Ta||i===Aa||i===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ca||i===Pa||i===La||i===Da||i===Ia||i===oo||i===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ca||i===Pa)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===La)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Da)return r.COMPRESSED_R11_EAC;if(i===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return r.COMPRESSED_RG11_EAC;if(i===Na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ua||i===Oa||i===Fa||i===za||i===Ba||i===ka||i===Ha||i===Ga||i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ua)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Za||i===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$a)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ja||i===Qa||i===ao||i===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new zu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ri({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ux extends Si{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null;const v=typeof XRWebGLBinding<"u",_=new hx,m={},y=e.getContextAttributes();let w=null,M=null;const S=[],b=[],g=new tt;let x=null,A=null;const R=new on;R.viewport=new Ce;const L=new on;L.viewport=new Ce;const U=[R,L],H=new wm;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=S[X];return nt===void 0&&(nt=new Ho,S[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=S[X];return nt===void 0&&(nt=new Ho,S[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=S[X];return nt===void 0&&(nt=new Ho,S[X]=nt),nt.getHandSpace()};function V(X){const nt=b.indexOf(X.inputSource);if(nt===-1)return;const lt=S[nt];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||o),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let X=0;X<S.length;X++){const nt=b[X];nt!==null&&(b[X]=null,S[X].disconnect(nt))}D=null,z=null,_.reset();for(const X in m)delete m[X];if(t.setRenderTarget(w),u=null,d=null,f=null,s=null,M=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(g.width,g.height,!1),A!==null){const X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Mt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?xi:wi,Mt=y.stencil?fs:Fn);const Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Un(d.textureWidth,d.textureHeight,{format:Nn,type:pn,depthTexture:new ms(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Un(u.framebufferWidth,u.framebufferHeight,{format:Nn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(X){for(let nt=0;nt<X.removed.length;nt++){const lt=X.removed[nt],Mt=b.indexOf(lt);Mt>=0&&(b[Mt]=null,S[Mt].disconnect(lt))}for(let nt=0;nt<X.added.length;nt++){const lt=X.added[nt];let Mt=b.indexOf(lt);if(Mt===-1){for(let Tt=0;Tt<S.length;Tt++)if(Tt>=b.length){b.push(lt),Mt=Tt;break}else if(b[Tt]===null){b[Tt]=lt,Mt=Tt;break}if(Mt===-1)break}const rt=S[Mt];rt&&rt.connect(lt)}}function I(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,lt=X.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(lt=_.depthFar)),H.near=L.near=R.near=nt,H.far=L.far=R.far=lt,(D!==H.near||z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,z=H.far),H.layers.mask=X.layers.mask|6,R.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;const Mt=X.parent,rt=H.cameras;I(H,Mt);for(let Tt=0;Tt<rt.length;Tt++)I(rt[Tt],Mt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),W(X,H,Mt)};function W(X,nt,lt){lt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ps*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(X){return m[X]};let F=null;function Z(X,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){const lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Mt=!1;lt.length!==H.cameras.length&&(H.cameras.length=0,Mt=!0);for(let Pt=0;Pt<lt.length;Pt++){const Vt=lt[Pt];let qt=null;if(u!==null)qt=u.getViewport(Vt);else{const ct=f.getViewSubImage(d,Vt);qt=ct.viewport,Pt===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let it=U[Pt];it===void 0&&(it=new on,it.layers.enable(Pt),it.viewport=new Ce,U[Pt]=it),it.matrix.fromArray(Vt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Vt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(qt.x,qt.y,qt.width,qt.height),Pt===0&&(H.matrix.copy(it.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Mt===!0&&H.cameras.push(it)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Pt=f.getDepthInformation(lt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(Pt,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Pt=0;Pt<lt.length;Pt++){const Vt=lt[Pt].camera;if(Vt){let qt=m[Vt];qt||(qt=new zu,m[Vt]=qt);const it=f.getCameraImage(Vt);qt.sourceTexture=it}}}}for(let lt=0;lt<S.length;lt++){const Mt=b[lt],rt=S[lt];Mt!==null&&rt!==void 0&&rt.update(Mt,nt,c||o)}F&&F(X,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}const ot=new Qu;ot.setAnimationLoop(Z),this.setAnimationLoop=function(X){F=X},this.dispose=function(){}}}const dx=new ce,cd=new Yt;cd.set(-1,0,0,0,1,0,0,0,1);function fx(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Yu(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,y,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),f(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&u(_,m,M)):m.isMeshMatcapMaterial?(r(_,m),p(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),v(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,y,w):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Je&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Je&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const y=t.get(m),w=y.envMap,M=y.envMapRotation;w&&(_.envMap.value=w,_.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(cd),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,y,w){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*y,_.scale.value=w*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function f(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function u(_,m,y){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function v(_,m){const y=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function px(n,t,e,i){let s={},r={};function o(y,w){const M=w.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,w){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",_));const S=w.program;i.updateUBOMapping(y,S);const b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){const w=n.createBuffer(),M=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){const w=s[y.id],M=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,g=M.length;b<g;b++){const x=M[b];if(Array.isArray(x))for(let A=0,R=x.length;A<R;A++)h(x[A],b,A,S);else h(x,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,M,S){if(d(y,w,M,S)===!0){const b=y.__offset,g=y.value;if(Array.isArray(g)){let x=0;for(let A=0;A<g.length;A++){const R=g[A],L=v(R,!0);f(R,y.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function f(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,S){const b=y.value,g=w+"_"+M;if(Array.isArray(b)){S[g]===void 0&&(S[g]=[]);const x=S[g];let A=!1;for(let R=0;R<b.length;R++)u(b[R],x,R)===!0&&(A=!0);return A}return u(b,S,g)}function u(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{const S=w[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){const w=y.uniforms;let M=0;const S=16;for(let g=0,x=w.length;g<x;g++){const A=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,L=A.length;R<L;R++){const U=A[R],H=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(w[g])||Array.isArray(U.value);let z=M;for(let P=0,k=H.length;P<k;P++){const I=H[P],W=v(I,D),F=M%S,Z=F%W.boundary,ot=F+Z;M+=Z,ot!==0&&S-ot<W.storage&&(M+=S-ot),P===0&&(z=M),M+=W.storage}const V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((M-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}const b=M%S;return b>0&&(M+=S-b),y.__size=M,y.__cache={},this}function v(y,w){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(y){const w=y.target;w.removeEventListener("dispose",_),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(const y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}const mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function gx(){return Dn===null&&(Dn=new Uu(mx,16,16,Ni,zn),Dn.name="DFG_LUT",Dn.minFilter=an,Dn.magFilter=an,Dn.wrapS=nn,Dn.wrapT=nn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class hd{constructor(t={}){const{canvas:e=Vf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=pn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=u,_=new Set([Al,Tl,bl]),m=new Set([pn,Fn,Qs,fs,wl,Sl]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let S=null,b=null;const g=[],x=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,U=null,H=null,D=null,z=null;this._outputColorSpace=ze;let V=0,P=0,k=null,I=-1,W=null;const F=new Ce,Z=new Ce;let ot=null;const X=new Gt(0);let nt=0,lt=e.width,Mt=e.height,rt=1,Tt=null,Kt=null;const Pt=new Ce(0,0,lt,Mt),Vt=new Ce(0,0,lt,Mt);let qt=!1;const it=new er,ct=new Nl;let pt=!1,bt=!1;const vt=new ce,$t=new N,Ut=new Ce,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function fe(){return k===null?rt:1}let G=i;function Ue(T,B){return e.getContext(T,B)}let ee,ve,wt,Le,zt,Wt,C,E,Y,ht,st,mt,St,J,Q,_t,O,et,K,xt,dt,gt,Ot;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",At,!1),G===null){const B="webgl2";if(G=Ue(B,T),G===null)throw Ue(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(T){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),de("WebGLRenderer: "+T.message),T}function Qt(){ee=new y1(G),ee.init(),dt=new ax(G,ee),ve=new c1(G,ee,t,dt),wt=new rx(G,ee),ve.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),H=G.createFramebuffer(),D=G.createFramebuffer(),z=G.createFramebuffer(),Le=new S1(G),zt=new X_,Wt=new ox(G,ee,wt,zt,ve,dt,Le),C=new v1(R),E=new bm(G),gt=new a1(G,E),Y=new M1(G,E,Le,gt),ht=new b1(G,Y,E,gt,Le),et=new E1(G,ve,Wt),Q=new h1(zt),st=new W_(R,C,ee,ve,gt,Q),mt=new fx(R,zt),St=new Y_,J=new Q_(ee),O=new o1(R,C,wt,ht,p,l),_t=new sx(R,ht,ve),Ot=new px(G,Le,ve,wt),K=new l1(G,ee,Le),xt=new w1(G,ee,Le),Le.programs=st.programs,R.capabilities=ve,R.extensions=ee,R.properties=zt,R.renderLists=St,R.shadowMap=_t,R.state=wt,R.info=Le}v!==pn&&(A=new A1(v,e.width,e.height,a,s,r));const ut=new ux(R,G);this.xr=ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(lt,Mt,!1))},this.getSize=function(T){return T.set(lt,Mt)},this.setSize=function(T,B,$=!0){if(ut.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,Mt=B,e.width=Math.floor(T*rt),e.height=Math.floor(B*rt),$===!0&&(e.style.width=T+"px",e.style.height=B+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(lt*rt,Mt*rt).floor()},this.setDrawingBufferSize=function(T,B,$){lt=T,Mt=B,rt=$,e.width=Math.floor(T*$),e.height=Math.floor(B*$),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(v===pn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,B,$,q){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,B,$,q),wt.viewport(F.copy(Pt).multiplyScalar(fe()).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,B,$,q){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,B,$,q),wt.scissor(Z.copy(Vt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){wt.setScissorTest(qt=T)},this.setOpaqueSort=function(T){Tt=T},this.setTransparentSort=function(T){Kt=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let q=0;if(T){let j=!1;if(k!==null){const Et=k.texture.format;j=_.has(Et)}if(j){const Et=k.texture.type,Lt=m.has(Et),yt=O.getClearColor(),Ct=O.getClearAlpha(),Nt=yt.r,jt=yt.g,se=yt.b;Lt?(y[0]=Nt,y[1]=jt,y[2]=se,y[3]=Ct,G.clearBufferuiv(G.COLOR,0,y)):(w[0]=Nt,w[1]=jt,w[2]=se,w[3]=Ct,G.clearBufferiv(G.COLOR,0,w))}else q|=G.COLOR_BUFFER_BIT}B&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),O.dispose(),St.dispose(),J.dispose(),Wt.dispose(),zt.dispose(),C.dispose(),ht.dispose(),Y.dispose(),gt.dispose(),Ot.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",$l),ut.removeEventListener("sessionend",Zl),Ai.stop()};function Ft(T){T.preventDefault(),mc("WebGLRenderer: Context Lost."),L=!0}function Jt(){mc("WebGLRenderer: Context Restored."),L=!1;const T=Le.autoReset,B=_t.enabled,$=_t.autoUpdate,q=_t.needsUpdate,j=_t.type;Qt(),Le.autoReset=T,_t.enabled=B,_t.autoUpdate=$,_t.needsUpdate=q,_t.type=j}function At(T){de("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){const B=T.target;B.removeEventListener("dispose",ge),Ve(B)}function Ve(T){oi(T),zt.remove(T)}function oi(T){const B=zt.get(T).programs;B!==void 0&&(B.forEach(function($){st.releaseProgram($)}),T.isShaderMaterial&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,q,j,Et){B===null&&(B=ne);const Lt=j.isMesh&&j.matrixWorld.determinantAffine()<0,yt=Gd(T,B,$,q,j);wt.setMaterial(q,Lt);let Ct=$.index,Nt=1;if(q.wireframe===!0){if(Ct=Y.getWireframeAttribute($),Ct===void 0)return;Nt=2}const jt=$.drawRange,se=$.attributes.position;let Dt=jt.start*Nt,re=(jt.start+jt.count)*Nt;Et!==null&&(Dt=Math.max(Dt,Et.start*Nt),re=Math.min(re,(Et.start+Et.count)*Nt)),Ct!==null?(Dt=Math.max(Dt,0),re=Math.min(re,Ct.count)):se!=null&&(Dt=Math.max(Dt,0),re=Math.min(re,se.count));const Oe=re-Dt;if(Oe<0||Oe===1/0)return;gt.setup(j,q,yt,$,Ct);let we,ye=K;if(Ct!==null&&(we=E.get(Ct),ye=xt,ye.setIndex(we)),j.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*fe()),ye.setMode(G.LINES)):ye.setMode(G.TRIANGLES);else if(j.isLine){let je=q.linewidth;je===void 0&&(je=1),wt.setLineWidth(je*fe()),j.isLineSegments?ye.setMode(G.LINES):j.isLineLoop?ye.setMode(G.LINE_LOOP):ye.setMode(G.LINE_STRIP)}else j.isPoints?ye.setMode(G.POINTS):j.isSprite&&ye.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ye.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const je=j._multiDrawStarts,It=j._multiDrawCounts,tn=j._multiDrawCount,pe=Ct?E.get(Ct).bytesPerElement:1,Ri=zt.get(q).currentProgram.getUniforms();for(let $e=0;$e<tn;$e++)Ri.setValue(G,"_gl_DrawID",$e),ye.render(je[$e]/pe,It[$e])}else if(j.isInstancedMesh)ye.renderInstances(Dt,Oe,j.count);else if($.isInstancedBufferGeometry){const je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,je);ye.renderInstances(Dt,Oe,It)}else ye.render(Dt,Oe)};function jl(T,B,$,q){U!==null&&T.isNodeMaterial&&U.setObject(q,T),pt===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===Te&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,bs(T,B,q),T.side=Mi,T.needsUpdate=!0,bs(T,B,q),T.side=Te):bs(T,B,q)}this.compile=function(T,B,$=null){$===null&&($=T),U!==null&&U.renderStart(T,B,$),b=J.get($),b.init(B),x.push(b),$.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),T!==$&&T.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),bt=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,bt),pt===!0&&Q.setGlobalState(this.clippingPlanes,B),U!==null&&_t.render(b.state.shadowsArray,$,B);const q=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Et=j.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const yt=Et[Lt];jl(yt,$,B,j),q.add(yt)}else jl(Et,$,B,j),q.add(Et)}),b=x.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(T,B,$=null){const q=this.compile(T,B,$);return new Promise(j=>{function Et(){if(q.forEach(function(Lt){const Ct=zt.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&q.delete(Lt)}),q.size===0){j(T);return}setTimeout(Et,10)}ee.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Po=null;function kd(T){Po&&Po(T)}function $l(){Ai.stop()}function Zl(){Ai.start()}const Ai=new Qu;Ai.setAnimationLoop(kd),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(T){Po=T,ut.setAnimationLoop(T),T===null?Ai.stop():Ai.start()},ut.addEventListener("sessionstart",$l),ut.addEventListener("sessionend",Zl),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,B);const $=ut.enabled===!0&&ut.isPresenting===!0,q=A!==null&&(k===null||$)&&A.begin(R,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,k),b=J.get(T,x.length),b.init(B),b.state.textureUnits=Wt.getTextureUnits(),x.push(b),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ct.setFromArrayCamera(B):it.setFromProjectionMatrix(vt,Rn,B.reversedDepth),bt=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,bt),S=St.get(T,g.length),S.init(),g.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){const Lt=R.xr.getDepthSensingMesh();Lt!==null&&Lo(Lt,B,-1/0,R.sortObjects)}Lo(T,B,0,R.sortObjects),S.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Tt,Kt),ie=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ie&&O.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Q.beginShadows();const j=b.state.shadowsArray;if(_t.render(j,T,B),pt===!0&&Q.endShadows(),(q&&A.hasRenderPass())===!1){const Lt=S.opaque,yt=S.transmissive;if(b.setupLights(),B.isArrayCamera){const Ct=B.cameras;if(yt.length>0)for(let Nt=0,jt=Ct.length;Nt<jt;Nt++){const se=Ct[Nt];Jl(Lt,yt,T,se)}ie&&O.render(T);for(let Nt=0,jt=Ct.length;Nt<jt;Nt++){const se=Ct[Nt];Kl(S,T,se,se.viewport)}}else yt.length>0&&Jl(Lt,yt,T,B),ie&&O.render(T),Kl(S,T,B)}k!==null&&P===0&&(Wt.updateMultisampleRenderTarget(k),Wt.updateRenderTargetMipmap(k)),q&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),gt.resetDefaultState(),I=-1,W=null,x.pop(),x.length>0?(b=x[x.length-1],Wt.setTextureUnits(b.state.textureUnits),pt===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,U!==null&&U.renderEnd()};function Lo(T,B,$,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const Lt=B.isArrayCamera?ct:it;if(!T.frustumCulled||T.intersectsFrustum(Lt)){q&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);const yt=ht.update(T),Ct=T.material;Ct.visible&&S.push(T,yt,Ct,$,Ut.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const Lt=B.isArrayCamera?ct:it;if(!T.frustumCulled||T.intersectsFrustum(Lt)){const yt=ht.update(T),Ct=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ut.copy(yt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Ct)){const Nt=yt.groups;for(let jt=0,se=Nt.length;jt<se;jt++){const Dt=Nt[jt],re=Ct[Dt.materialIndex];re&&re.visible&&S.push(T,yt,re,$,Ut.z,Dt,B)}}else Ct.visible&&S.push(T,yt,Ct,$,Ut.z,null,B)}}}const Et=T.children;for(let Lt=0,yt=Et.length;Lt<yt;Lt++)Lo(Et[Lt],B,$,q)}function Kl(T,B,$,q){const{opaque:j,transmissive:Et,transparent:Lt}=T;b.setupLightsView($),pt===!0&&Q.setGlobalState(R.clippingPlanes,$),q&&wt.viewport(F.copy(q)),j.length>0&&pr(j,B,$),Et.length>0&&pr(Et,B,$),Lt.length>0&&pr(Lt,B,$),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Jl(T,B,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){const Dt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Un(1,1,{generateMipmaps:!0,type:Dt?zn:pn,minFilter:_i,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const Et=b.state.transmissionRenderTarget[q.id],Lt=q.viewport||F;Et.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);const yt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(X),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),ie&&O.render($);const jt=R.toneMapping;R.toneMapping=ti;const se=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),pt===!0&&Q.setGlobalState(R.clippingPlanes,q),pr(T,$,q),Wt.updateMultisampleRenderTarget(Et),Wt.updateRenderTargetMipmap(Et),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let re=0,Oe=B.length;re<Oe;re++){const we=B[re],{object:ye,geometry:je,material:It,group:tn}=we;if(It.side===Te&&ye.layers.test(q.layers)){const pe=It.side;It.side=Je,It.needsUpdate=!0,Ql(ye,$,q,je,It,tn),It.side=pe,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Wt.updateMultisampleRenderTarget(Et),Wt.updateRenderTargetMipmap(Et))}R.setRenderTarget(yt,Ct,Nt),R.setClearColor(X,nt),se!==void 0&&(q.viewport=se),R.toneMapping=jt}function pr(T,B,$){const q=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Et=T.length;j<Et;j++){const Lt=T[j],{object:yt,geometry:Ct,group:Nt}=Lt;let jt=Lt.material;jt.allowOverride===!0&&q!==null&&(jt=q),yt.layers.test($.layers)&&Ql(yt,B,$,Ct,jt,Nt)}}function Ql(T,B,$,q,j,Et){U!==null&&j.isNodeMaterial&&U.setObject(T,j),T.onBeforeRender(R,B,$,q,j,Et),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(R,B,$,q,T,Et),j.transparent===!0&&j.side===Te&&j.forceSinglePass===!1?(j.side=Je,j.needsUpdate=!0,R.renderBufferDirect($,B,q,j,T,Et),j.side=Mi,j.needsUpdate=!0,R.renderBufferDirect($,B,q,j,T,Et),j.side=Te):R.renderBufferDirect($,B,q,j,T,Et),T.onAfterRender(R,B,$,q,j,Et)}function tc(T){let B=0;for(const $ of T)$.texture!==null&&B++;return B}function bs(T,B,$){B.isScene!==!0&&(B=ne);const q=zt.get(T),j=b.state.lights,Et=b.state.shadowsArray,Lt=j.state.version,yt=st.getParameters(T,j.state,Et,B,$,b.state.lightProbeGridArray),Ct=st.getProgramCacheKey(yt);let Nt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=C.get(T.envMap||q.environment,jt),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",ge),Nt=new Map,q.programs=Nt,q.programVariants=new Map);let se=Nt.get(Ct);if(se!==void 0){if(q.currentProgram===se&&q.lightsStateVersion===Lt)return nc(T,yt),se}else yt.uniforms=st.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,$,yt),T.onBeforeCompile(yt,R),se=st.acquireProgram(yt,Ct),Nt.set(Ct,se),q.uniforms=yt.uniforms;const Dt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),nc(T,yt),q.needsLights=Wd(T),q.lightsStateVersion=Lt,q.needsLights&&(Dt.ambientLightColor.value=j.state.ambient,Dt.lightProbe.value=j.state.probe,Dt.sunLights.value=j.state.sun,Dt.sunLightShadows.value=j.state.sunShadow,Dt.directionalLights.value=j.state.directional,Dt.directionalLightShadows.value=j.state.directionalShadow,Dt.spotLights.value=j.state.spot,Dt.spotLightShadows.value=j.state.spotShadow,Dt.rectAreaLights.value=j.state.rectArea,Dt.ltc_1.value=j.state.rectAreaLTC1,Dt.ltc_2.value=j.state.rectAreaLTC2,Dt.pointLights.value=j.state.point,Dt.pointLightShadows.value=j.state.pointShadow,Dt.hemisphereLights.value=j.state.hemi,Dt.sunShadowMatrix.value=j.state.sunShadowMatrix,Dt.sunShadowCascade.value=j.state.sunShadowCascade,Dt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Dt.spotLightMatrix.value=j.state.spotLightMatrix,Dt.spotLightMap.value=j.state.spotLightMap,Dt.pointShadowMatrix.value=j.state.pointShadowMatrix),q.numLightProbeGrids=tc(b.state.lightProbeGridArray),q.currentProgram=se,q.uniformsList=null,se}function Hd(T,B,$,q,j){const Et=zt.get(T),Lt=Et.currentProgram.id+","+q+","+j;let yt=Et.programVariants.get(Lt);return yt===void 0?(yt=bs(T,B,$),Et.programVariants.set(Lt,yt)):(Et.currentProgram=yt,Et.uniformsList=null,Et.outputColorSpace=q,Et.toneMapping=j),yt}function ec(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=no.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function nc(T,B){const $=zt.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Gd(T,B,$,q,j){B.isScene!==!0&&(B=ne),Wt.resetTextureUnits();const Et=B.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,yt=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:le.workingColorSpace,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Nt=C.get(q.envMap||Lt,Ct),jt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,Oe=!!$.morphAttributes.color;let we=ti;q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(we=R.toneMapping);const ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,je=ye!==void 0?ye.length:0,It=zt.get(q),tn=b.state.lights;if(pt===!0&&(bt===!0||T!==W)){const Re=T===W&&q.id===I;Q.setState(q,T,Re)}let pe=!1,Ri=!1;q.version===It.__version?It.needsLights&&It.lightsStateVersion!==tn.state.version||j.isBatchedMesh&&It.batching===!1||!j.isBatchedMesh&&It.batching===!0||j.isBatchedMesh&&It.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&It.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&It.instancing===!1||!j.isInstancedMesh&&It.instancing===!0||j.isSkinnedMesh&&It.skinning===!1||!j.isSkinnedMesh&&It.skinning===!0||j.isInstancedMesh&&It.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&It.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&It.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&It.instancingMorph===!1&&j.morphTexture!==null||It.envMap!==Nt||q.fog===!0&&It.fog!==Et||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Q.numPlanes||It.numIntersection!==Q.numIntersection)||It.vertexAlphas!==jt||It.vertexTangents!==se||It.morphTargets!==Dt||It.morphNormals!==re||It.morphColors!==Oe||It.morphTargetsCount!==je||It.numLightProbeGrids!==tc(b.state.lightProbeGridArray)?pe=!0:(It.outputColorSpace!==yt||It.toneMapping!==we)&&(Ri=!0):(pe=!0,It.__version=q.version);let $e=It.currentProgram;(pe===!0||Ri===!0)&&($e=Ri===!0?Hd(q,B,j,yt,we):bs(q,B,j),U&&q.isNodeMaterial&&U.onUpdateProgram(q,$e,It));let mr=!1,ai=!1,Ci=!1;const ue=$e.getUniforms(),qe=It.uniforms;if(wt.useProgram($e.program)&&(mr=!0,ai=!0,Ci=!0),q.id!==I&&(I=q.id,ai=!0),mr||W!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(G,"projectionMatrix",T.projectionMatrix),ue.setValue(G,"viewMatrix",T.matrixWorldInverse);const We=ue.map.cameraPosition;We!==void 0&&We.setValue(G,$t.setFromMatrixPosition(T.matrixWorld)),ve.logarithmicDepthBuffer&&ue.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,ai=!0,Ci=!0)}if(It.needsLights&&(tn.state.sunShadowMap.length>0&&ue.setValue(G,"sunShadowMap",tn.state.sunShadowMap,Wt),tn.state.directionalShadowMap.length>0&&ue.setValue(G,"directionalShadowMap",tn.state.directionalShadowMap,Wt),tn.state.spotShadowMap.length>0&&ue.setValue(G,"spotShadowMap",tn.state.spotShadowMap,Wt),tn.state.pointShadowMap.length>0&&ue.setValue(G,"pointShadowMap",tn.state.pointShadowMap,Wt)),j.isSkinnedMesh){ue.setOptional(G,j,"bindMatrix"),ue.setOptional(G,j,"bindMatrixInverse");const Re=j.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(G,"boneTexture",Re.boneTexture,Wt))}j.isBatchedMesh&&(ue.setOptional(G,j,"batchingTexture"),ue.setValue(G,"batchingTexture",j._matricesTexture,Wt),ue.setOptional(G,j,"batchingIdTexture"),ue.setValue(G,"batchingIdTexture",j._indirectTexture,Wt),ue.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&ue.setValue(G,"batchingColorTexture",j._colorsTexture,Wt));const wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&et.update(j,$,$e),(ai||It.receiveShadow!==j.receiveShadow)&&(It.receiveShadow=j.receiveShadow,ue.setValue(G,"receiveShadow",j.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(qe.envMapIntensity.value=B.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=gx()),ai){if(ue.setValue(G,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Vd(qe,Ci),Et&&q.fog===!0&&mt.refreshFogUniforms(qe,Et),mt.refreshMaterialUniforms(qe,q,rt,Mt,b.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){const Re=M;let We=0;for(const Hn of b.state.lightProbeGridArray)Hn.texture!==null&&(Re.textures[We]=Hn.texture,Re.min[We]=Hn.boundingBox.min,Re.max[We]=Hn.boundingBox.max,Re.resolution[We]=Hn.resolution,We++);for(const Hn in Re)Re[Hn].length=We;qe.probesSH.value=Re.textures,qe.probesMin.value=Re.min,qe.probesMax.value=Re.max,qe.probesResolution.value=Re.resolution}no.upload(G,ec(It),qe,Wt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(no.upload(G,ec(It),qe,Wt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(G,"center",j.center),ue.setValue(G,"modelViewMatrix",j.modelViewMatrix),ue.setValue(G,"normalMatrix",j.normalMatrix),ue.setValue(G,"modelMatrix",j.matrixWorld),q.uniformsGroups!==void 0){const Re=q.uniformsGroups;for(let We=0,Hn=Re.length;We<Hn;We++){const sc=Re[We];Ot.update(sc,$e),Ot.bind(sc,$e)}}return $e}function Vd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Wd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,B,$){const q=zt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=B,zt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const $=zt.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){k=T,V=B,P=$;let q=null,j=!1,Et=!1;if(T){const yt=zt.get(T);if(yt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,yt.__webglFramebuffer),F.copy(T.viewport),Z.copy(T.scissor),ot=T.scissorTest,wt.viewport(F),wt.scissor(Z),wt.setScissorTest(ot),I=-1;return}else if(yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(yt.__hasExternalTextures)Wt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const jt=T.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&zt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}const Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);const Nt=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[B])?q=Nt[B][$]:q=Nt[B],j=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?q=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?q=Nt[$]:q=Nt,F.copy(T.viewport),Z.copy(T.scissor),ot=T.scissorTest}else F.copy(Pt).multiplyScalar(rt).floor(),Z.copy(Vt).multiplyScalar(rt).floor(),ot=qt;if($!==0&&(q=H),wt.bindFramebuffer(G.FRAMEBUFFER,q)&&wt.drawBuffers(T,q),wt.viewport(F),wt.scissor(Z),wt.setScissorTest(ot),j){const yt=zt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,$)}else if(Et){const yt=B;for(let Ct=0;Ct<T.textures.length;Ct++){const Nt=zt.get(T.textures[Ct]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ct,Nt.__webglTexture,$,yt)}}else if(T!==null&&$!==0){const yt=zt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yt.__webglTexture,$)}I=-1};function ic(T){const B=zt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=ve.textureFormatReadable(T.format),B.__typeReadable=ve.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,q,j,Et,Lt,yt=0){if(!(T&&T.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){wt.bindFramebuffer(G.FRAMEBUFFER,Ct);try{const Nt=T.textures[yt],jt=Nt.format,se=Nt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);const Dt=ic(Nt);if(Dt.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&$>=0&&$<=T.height-j&&G.readPixels(B,$,q,j,dt.convert(jt),dt.convert(se),Et)}finally{const Nt=k!==null?zt.get(k).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,q,j,Et,Lt,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(B>=0&&B<=T.width-q&&$>=0&&$<=T.height-j){wt.bindFramebuffer(G.FRAMEBUFFER,Ct);const Nt=T.textures[yt],jt=Nt.format,se=Nt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);const Dt=ic(Nt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,re),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(B,$,q,j,dt.convert(jt),dt.convert(se),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Oe=k!==null?zt.get(k).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,Oe);const we=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Wf(G,we,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,re),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(re),G.deleteSync(we),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){const q=Math.pow(2,-$),j=Math.floor(T.image.width*q),Et=Math.floor(T.image.height*q),Lt=B!==null?B.x:0,yt=B!==null?B.y:0;Wt.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Lt,yt,j,Et),wt.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,q=null,j=0,Et=0){let Lt,yt,Ct,Nt,jt,se,Dt,re,Oe;const we=T.isCompressedTexture?T.mipmaps[Et]:T.image;if($!==null)Lt=$.max.x-$.min.x,yt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,Nt=$.min.x,jt=$.min.y,se=$.isBox3?$.min.z:0;else{const ue=Math.pow(2,-j);Lt=Math.floor(we.width*ue),yt=Math.floor(we.height*ue),T.isDataArrayTexture?Ct=we.depth:T.isData3DTexture?Ct=Math.floor(we.depth*ue):Ct=1,Nt=0,jt=0,se=0}q!==null?(Dt=q.x,re=q.y,Oe=q.z):(Dt=0,re=0,Oe=0);const ye=dt.convert(B.format),je=dt.convert(B.type);let It;B.isData3DTexture?(Wt.setTexture3D(B,0),It=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),It=G.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),It=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const tn=wt.getParameter(G.UNPACK_ROW_LENGTH),pe=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ri=wt.getParameter(G.UNPACK_SKIP_PIXELS),$e=wt.getParameter(G.UNPACK_SKIP_ROWS),mr=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,we.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,Nt),wt.pixelStorei(G.UNPACK_SKIP_ROWS,jt),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,se);const ai=T.isDataArrayTexture||T.isData3DTexture,Ci=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const ue=zt.get(T),qe=zt.get(B),wn=zt.get(ue.__renderTarget),Re=zt.get(qe.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,wn.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let We=0;We<Ct;We++)ai&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,j,se+We),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,Et,Oe+We)),G.blitFramebuffer(Nt,jt,Nt+Lt,jt+yt,Dt,re,Dt+Lt,re+yt,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||zt.has(T)){const ue=zt.get(T),qe=zt.get(B);wt.bindFramebuffer(G.READ_FRAMEBUFFER,D),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let wn=0;wn<Ct;wn++)ai?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ue.__webglTexture,j,se+wn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ue.__webglTexture,j),Ci?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.__webglTexture,Et,Oe+wn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qe.__webglTexture,Et),j!==0?G.blitFramebuffer(Nt,jt,Nt+Lt,jt+yt,Dt,re,Dt+Lt,re+yt,G.COLOR_BUFFER_BIT,G.NEAREST):Ci?G.copyTexSubImage3D(It,Et,Dt,re,Oe+wn,Nt,jt,Lt,yt):G.copyTexSubImage2D(It,Et,Dt,re,Nt,jt,Lt,yt);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ci?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(It,Et,Dt,re,Oe,Lt,yt,Ct,ye,je,we.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(It,Et,Dt,re,Oe,Lt,yt,Ct,ye,we.data):G.texSubImage3D(It,Et,Dt,re,Oe,Lt,yt,Ct,ye,je,we):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,Dt,re,Lt,yt,ye,je,we.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,Dt,re,we.width,we.height,ye,we.data):G.texSubImage2D(G.TEXTURE_2D,Et,Dt,re,Lt,yt,ye,je,we);wt.pixelStorei(G.UNPACK_ROW_LENGTH,tn),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ri),wt.pixelStorei(G.UNPACK_SKIP_ROWS,$e),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,mr),Et===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(It),wt.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){V=0,P=0,k=null,wt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const _h={type:"change"},Bl={type:"start"},ud={type:"end"},Hr=new Il,xh=new Kn,_x=Math.cos(70*el.DEG2RAD),Be=new N,rn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},la=1e-6;class dd extends Sm{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Bn,this._lastTargetPosition=new N,this._quat=new Bn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jc,this._sphericalDelta=new jc,this._scale=1,this._panOffset=new N,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new N,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vx.bind(this),this._onPointerDown=xx.bind(this),this._onPointerUp=yx.bind(this),this._onContextMenu=Ax.bind(this),this._onMouseWheel=Sx.bind(this),this._onKeyDown=Ex.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=Tx.bind(this),this._onMouseDown=Mx.bind(this),this._onMouseMove=wx.bind(this),this._interceptControlDown=Rx.bind(this),this._interceptControlUp=Cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_h),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Be.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hr.origin.copy(this.object.position),Hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hr.direction))<_x?this.object.lookAt(this.target):(xh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hr.intersectPlane(xh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>la||8*(1-this._lastQuaternion.dot(this.object.quaternion))>la||this._lastTargetPosition.distanceToSquared(this.target)>la?(this.dispatchEvent(_h),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function xx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function vx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ud),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Mx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Bl)}function wx(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Sx(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(Bl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ud))}function Ex(n){this.enabled!==!1&&this._handleKeyDown(n)}function bx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1){this.state=me.NONE;break}this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1){this.state=me.NONE;break}this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Bl)}function Tx(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function Ax(n){this.enabled!==!1&&n.preventDefault()}function Rx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class fd extends Dl{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Bt;t.deleteAttribute("uv");const e=new Ae({side:Je}),i=new Ae,s=new ym(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new at(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new be(t,i,6),a=new xe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new at(t,Qi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new at(t,Qi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new at(t,Qi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const f=new at(t,Qi(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new at(t,Qi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const u=new at(t,Qi(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Qi(n){return new gn({color:0,emissive:16777215,emissiveIntensity:n})}const Px={minX:-1274.01},Lx=[.9243,.3816],Dx=[[-270.08,1040],[-244.89,984.02],[-210.8,903.99],[-169.82,804.68],[-136.69,722.64],[-118.29,674.96],[-110.96,648.79],[-112.87,630.4],[-120.53,612.21],[-124.77,589.15],[-116.11,555.24],[-93.36,514.93],[-65.85,482.9],[-42.14,461.27],[-23.72,439.75],[-9.68,413.7],[3.4,386.06],[19.81,358.12],[39.65,326.32],[60.58,289.6],[80.16,252.91],[96.14,221.66],[107.75,197.81],[115.84,179.55],[121.68,163],[126.03,146.23],[129.24,129.19],[131.79,110.82],[134.24,91.01],[137.17,71.03],[141.29,50.9],[146.97,31.26],[153.22,13.21],[159.9,-5.98],[171.7,-32.71],[188.74,-65.18],[203.84,-95.78],[221.09,-133.7],[246.19,-186.98],[271.73,-246.71],[298.45,-317.99],[328.35,-398.57],[353.5,-466.21],[381.69,-534.82],[422.87,-627],[464.66,-720.76],[494.48,-791.19],[511.63,-838.99],[520,-873.52]],Ix=[{name:"黎黄陂路",osmWay:1033821880,rank:2,points:[[-.46,-659.84],[-9.45,-667.16],[-52.32,-702.12],[-111.74,-749.07],[-149.11,-778.37],[-151.56,-779.95],[-154.81,-781.73]]},{name:"江汉路",osmWay:128398503,rank:1,points:[[-695.37,149.17],[-692.92,151.47],[-565.99,268.69],[-537.57,295.13],[-524.3,307.47],[-432.27,393.07],[-378.66,444.36],[-343.37,477.61],[-303.1,512.44],[-295.02,519.29],[-256.18,554.93],[-238.34,572.62],[-220.17,590.59],[-206.66,603.96],[-194.33,615.92],[-176.46,632.15],[-124.57,606.49]]},{name:"沿江大道",osmWay:1525361212,rank:1,points:[[520,-873.52],[462.76,-741.48],[420.87,-646.85],[360.23,-491.96],[347.39,-460.3],[269.73,-262.31],[246.43,-203.91],[198.99,-102.76],[154.97,-14.87]]},{name:"沿江大道",osmWay:1525361213,rank:1,points:[[163.5,-7.49],[200.54,-80.27],[208.56,-97.86],[256.98,-198.3],[280.75,-257.67],[357.37,-456.19],[431.59,-642.7],[472.4,-737.12],[498.41,-799.24],[520,-849.73]]},{name:"沿江大道",osmWay:1570890673,rank:1,points:[[154.97,-14.87],[141.82,11.26],[137.71,22.23],[133.21,36.4],[130.52,46.36],[128.84,54.14],[126.65,67.15],[121.26,121.78],[119.07,134.93],[116.11,149.22],[112.39,163.51],[109.43,172.7],[104.68,182.79],[98.46,193.88]]},{name:"沿江大道",osmWay:1570890677,rank:1,points:[[106.89,200.13],[115.99,181.51],[118.69,174.55],[121.07,167.92],[125.24,152.67],[127.3,143.09],[129.61,129.82],[131.28,115.66],[134.83,85.2],[135.91,75.96],[137.84,61.16],[138.74,56.31],[140.54,48.65],[142.97,40.23],[146.58,29.64],[152.61,14.83],[163.5,-7.49]]},{name:"沿江大道",osmWay:1583991207,rank:1,points:[[98.46,193.88],[94.14,201.16],[22.04,333.63],[11.76,352.78],[-6.75,388.77],[-15.77,408.8]]},{name:"沿江大道",osmWay:1583991208,rank:1,points:[[65.96,280.14],[78.33,257.7],[102.11,210.09],[106.89,200.13]]},{name:"沿江大道",osmWay:1583991209,rank:1,points:[[-27.73,458.44],[-22.21,446.99],[-3.79,409.96],[24.73,354.57],[33.35,339.31],[65.96,280.14]]},{name:"前进五路",osmWay:177627390,rank:2,points:[[-835.04,366.11],[-948.58,255.28],[-952.56,251.61],[-956.72,247.79],[-983.39,223.26],[-1067.2,146.18],[-1120,97.62]]},{name:"中山大道",osmWay:177629404,rank:1,points:[[-584.07,-102.74],[-611.41,-18.55],[-627.78,29.9],[-633.04,42.08],[-645.52,71],[-671.22,109.27],[-697.89,146.71],[-707.8,159.62],[-739.68,207.35],[-752.68,226.86],[-776.61,262.8],[-778.41,265.49],[-835.04,366.11],[-879.25,443.71],[-892.54,463.81],[-914.65,486.43],[-943.68,509.38],[-960.09,521.91],[-971.17,529.32],[-989.73,541.06],[-1041.11,572.04],[-1091.23,601.65],[-1120,618.98]]},{name:"南京路",osmWay:177629550,rank:2,points:[[-1044.35,-491.06],[-1032.73,-481.05],[-1009.33,-459.06],[-949.51,-401.08],[-896.47,-350.12],[-874.52,-330.91],[-811.89,-276.1],[-737.53,-206.58],[-676.44,-150.25],[-651.34,-129.69],[-631.87,-118.27],[-584.07,-102.74],[-578.43,-101.83],[-575.1,-100.61],[-530.11,-77.26],[-415.72,-19.88]]},{name:"黎黄陂路",osmWay:177632669,rank:2,points:[[357.37,-456.19],[347.39,-460.3],[208.9,-516.31],[155.17,-534.68],[90.52,-587.41],[79.86,-596.12],[-.46,-659.84]]},{name:"胜利街",osmWay:177632990,rank:2,points:[[-415.72,-19.88],[-408.57,-31.68],[-327.63,-188.54],[-274.58,-282.98],[-223.96,-373.12],[-178.29,-441.73],[-95.1,-544.88],[-.46,-659.84],[63.99,-742.85]]},{name:"胜利街",osmWay:177632992,rank:2,points:[[-565.99,268.69],[-554.26,246.84],[-547.25,233.77],[-494.97,136.38],[-489.38,125.37],[-480.22,107.31],[-415.72,-19.88]]},{name:"南京路",osmWay:177632994,rank:2,points:[[-415.72,-19.88],[-304.85,41.41],[-269.95,60.33],[-225.23,103.14],[-142.97,178.89],[6.87,323.55],[11.37,327.39],[15.42,329.94],[22.04,333.63],[33.35,339.31]]},{name:"鄱阳街",osmWay:177633141,rank:2,points:[[155.17,-534.68],[141.31,-524.22],[127.68,-512.36],[72.92,-472.28],[29.22,-440.54],[-39.41,-386.9],[-74.37,-350.67],[-110.52,-275.23],[-114.15,-266.89],[-123.57,-245.97],[-166.49,-156.83],[-172.75,-143.39],[-199.54,-87.02],[-221.37,-41.52],[-243.91,5.75],[-269.95,60.33],[-305.57,126.49],[-346.08,211.72],[-380.13,283.36],[-389.02,302.04],[-395.78,316.29],[-398.92,322.9],[-413.35,353.24],[-432.27,393.07]]},{name:"洞庭街",osmWay:177633143,rank:2,points:[[-303.1,512.44],[-282.95,470.47],[-281.67,467.81],[-269.94,443.38],[-260.03,422.73],[-250.71,403.31],[-243.27,387.83],[-233.43,367.32],[-215.08,329.09],[-142.97,178.89],[-126.48,145.39],[-123.68,139.7],[-116.82,125.77],[-109.59,111.07],[-108.37,108.59],[-71.19,33.1],[-22.52,-65.76],[2.75,-118.91],[8.4,-132.17],[9.87,-144.88],[10.11,-154.28],[10.13,-171.94],[13.54,-197],[18.61,-217.89],[27.86,-238.82],[32.89,-251.11],[89.33,-389.03],[155.17,-534.68]]},{name:"中山大道",osmWay:177634326,rank:1,points:[[-506.51,-317.16],[-494.05,-329.6],[-469.81,-357.2],[-447.78,-379.51],[-406.05,-424.94],[-363.33,-471.78],[-304.16,-536.73],[-298.07,-544.28],[-288.05,-558.12],[-222.51,-650.25],[-181.91,-713.88],[-149.11,-778.37],[-144.09,-789.29],[-109.43,-873.49],[-103.35,-883.65]]},{name:"兰陵路",osmWay:177634328,rank:2,points:[[-228.22,-655.71],[-222.51,-650.25],[-95.1,-544.88],[-42.23,-499.46],[-14.83,-478.96],[20.74,-451.73],[29.22,-440.54],[42.85,-425.19],[89.33,-389.03],[98.11,-382.57],[269.73,-262.31],[280.75,-257.67]]},{name:"合作路",osmWay:177634330,rank:2,points:[[198.99,-102.76],[32.89,-251.11],[-74.37,-350.67],[-178.29,-441.73],[-213.59,-472.5],[-298.07,-544.28],[-305.56,-549.04]]},{name:"青岛路",osmWay:177634331,rank:2,points:[[98.46,193.88],[88.66,186.29],[84.75,183.04],[77.17,176.65],[66.12,166.2],[-71.19,33.1],[-149.61,-39.51],[-199.54,-87.02]]},{name:"天津路",osmWay:177634332,rank:2,points:[[-363.33,-471.78],[-223.96,-373.12],[-209.14,-354.69],[-150.45,-302.68],[-114.15,-266.89],[-111.32,-257.41],[-6.88,-165.88],[-5.97,-165.26],[10.11,-154.28],[31.11,-137.31],[147.78,-21.98],[154.97,-14.87],[163.5,-7.49]]},{name:"车站路",osmWay:177782717,rank:2,points:[[322.49,-773.43],[168.35,-886.91],[92.54,-940]]},{name:"洞庭街",osmWay:177782760,rank:2,points:[[155.17,-534.68],[214.19,-605.9],[250.23,-660.44],[254.42,-666.78],[281.87,-706.31],[322.49,-773.43],[338.32,-798.6],[422.78,-940]]},{name:"胜利街",osmWay:178329422,rank:2,points:[[63.99,-742.85],[89.99,-778.89],[121.12,-822.47],[168.35,-886.91],[205.76,-940]]},{name:"沿江大道",osmWay:178329464,rank:1,points:[[-15.77,408.8],[-34.19,449.65],[-36.69,455],[-40.94,461.77],[-45.18,467.01],[-49.42,471.22],[-52.67,473.67],[-60.6,478.36],[-85.02,492.28],[-93.5,498.27],[-97.79,504.26],[-129.92,569.03],[-132.19,575.61],[-133.09,581.23],[-133.22,585.83],[-132.77,589.65],[-131.8,593.24],[-129.75,597.96],[-124.57,606.49],[-112.29,623.85],[-109.02,629.03],[-107.77,631.46],[-106.87,634.52],[-106.36,638.28],[-106.68,642.49],[-107.77,647.6],[-113.04,662.79],[-133.11,714.98],[-148.92,754.39],[-233.86,961.18],[-242.69,981.04]]},{name:"中山大道",osmWay:233487114,rank:1,points:[[-954.74,529.17],[-911.23,497.97],[-898.45,487.04],[-880.79,465.41],[-847.56,405.62],[-845.93,402.79],[-778.75,285.71],[-743.27,228.02],[-741.81,225.77],[-703.1,166.2],[-692.92,151.47],[-638.91,72.58],[-623.23,33.27],[-604.25,-18.39],[-602.42,-23.39],[-587.31,-69.24],[-579.21,-95.42],[-578.43,-101.83]]},{name:"沿江大道",osmWay:233487293,rank:1,points:[[-242.69,981.04],[-270.08,1040]]}],Nx={customs:{osmWay:128400530,osmName:"江汉关大楼",ring:[[-169.76,659.47],[-157.69,667.23],[-147.62,649.29],[-135.44,654.08],[-144.54,674.44],[-131.32,679.52],[-117.49,645.58],[-151.94,629.68]]},yokohama:{osmWay:1094546679,osmName:"汉口横滨正金银行大楼",ring:[[-48.91,259.3],[-22.62,283.49],[-14.25,282.66],[-3.41,261.15],[-28.35,238.3]]},citibank:{osmWay:767972189,osmName:"汉口花旗银行大楼旧址",ring:[[11.83,170.8],[29.95,188.65],[45.87,157.13],[27.01,139.65]]},hsbc:{osmWay:767972188,osmName:"汉口汇丰银行大楼旧址",ring:[[56.02,74.69],[58.84,71.81],[66.42,77.23],[56.48,97.28],[47.84,113.2],[35.34,102.26],[25.37,113.02],[51.39,137.39],[58.52,137.16],[70.62,109.27],[85.04,79.74],[59.77,53.52],[47.25,67.53]]},jingming:{osmWay:1092815752,osmName:"汉口景明大楼旧址",ring:[[-226.99,-91.32],[-220.1,-84.2],[-229.22,-69.53],[-221.38,-57.4],[-207.25,-85.09],[-221.64,-98.75]]},church:{osmWay:1031631415,osmName:"中俄文化交流馆",ring:[[-95.27,-224.92],[-99.29,-229.25],[-103.48,-225.42],[-99.46,-221.09],[-99.7,-215.42],[-95.86,-211.25],[-90.19,-211.01],[-86.01,-214.83],[-85.76,-220.49],[-89.6,-224.67]]},electric:{osmWay:1092815751,osmName:"汉口英商电灯公司旧址",ring:[[-47.24,-332.74],[-39.91,-340.14],[-47.49,-346.78],[-37.21,-358.65],[-28.73,-350.48],[-25.39,-353.67],[-44.67,-371.03],[-64.51,-348.97]]},zhan:{osmWay:767972192,osmName:"詹天佑故居",ring:[[41.29,-366.25],[36.14,-360.47],[33.98,-362.37],[39.15,-368.15],[36.99,-370.08],[32.18,-374.34],[20.62,-361.51],[33.45,-350.12],[43.81,-340.93],[53.26,-351.41],[55.37,-353.75]]},xintai:{osmWay:1091893008,osmName:"汉口新泰大楼旧址",ring:[[252.35,-315.19],[237.44,-294],[254.27,-281.5],[259.8,-280.48],[265.07,-283.16],[271.89,-304.6],[254.53,-313.03]]},russo:{osmWay:1091893007,osmName:"汉口华俄道胜银行旧址",ring:[[297.24,-514.18],[289.16,-493.33],[334.36,-476.07],[342.43,-496.91]]},"bagong-large":{osmWay:1314323878,osmName:"巴诺夫公馆（大巴公）",ring:[[62.16,-456.82],[43.05,-443.28],[43.05,-430.23],[71.54,-405.16],[86.75,-408.98],[101.36,-439.16]]},"bagong-small":{osmWay:767972191,osmName:"巴诺夫公馆（小巴公）",ring:[[126.57,-500.69],[124.59,-501.56],[122.18,-501.2],[120.1,-499.94],[62.16,-456.82],[101.36,-439.16],[127.56,-496.93],[127.76,-498.71]]},august7:{osmWay:1096143710,osmName:"八七会议会址",ring:[[113,-524.19],[65.05,-488.33],[73.06,-477.78],[121,-513.64]]},watertower:{osmWay:1033208646,osmName:"汉口水塔",ring:[[-852.22,324.53],[-850.84,332.45],[-844.25,337.06],[-842.24,336.7],[-841.54,340.68],[-837.63,340],[-838.34,336.03],[-836.33,335.68],[-831.7,329.1],[-833.09,321.2],[-839.67,316.58],[-847.61,317.96]]},"industrial-bank":{osmWay:1289238581,osmName:"中国实业银行大楼旧址",ring:[[-325.35,484.35],[-308.64,498.65],[-297.96,498.81],[-287.66,476.44],[-302.06,463.3],[-314.36,462.84]]},"shanghai-bank":{osmWay:1323368292,osmName:"上海银行汉口分行旧址",ring:[[-525.07,303.33],[-505.82,282.99],[-522.88,267.06],[-542.14,287.39]]},"navy-ymca":{osmWay:1096143703,osmName:"汉口美国海军青年会旧址/武汉基督教青年会组织",ring:[[128.2,-577.44],[140.01,-590.5],[119.96,-607.61],[108.67,-593.91]]},nanyang:{osmWay:128479563,osmName:"南洋大楼",ring:[[-1166.26,671.84],[-1194.01,692.26],[-1186.63,699.59],[-1166.77,711.15],[-1160.09,696.86],[-1151.35,689.19]]},dazhimen:{osmWay:1289238582,osmName:"大智门火车站",ring:[[-159.07,-1357.06],[-170.84,-1344.3],[-172.22,-1345.56],[-183.53,-1333.29],[-181.7,-1331.62],[-194.67,-1317.56],[-183.74,-1307.62],[-170.63,-1321.84],[-169.11,-1320.46],[-157.22,-1333.33],[-158.98,-1334.94],[-147.93,-1346.91]]},deming:{osmWay:1092815749,osmName:"江汉饭店",ring:[[234.36,-1069.13],[226.39,-1057.39],[247.02,-1043.42],[238.25,-1030.9],[252.77,-1020.38],[265.33,-1041.05],[266.48,-1045.01],[264.94,-1049.1]]}},Ux={clip:Px,riverNormal:Lx,quay:Dx,streets:Ix,footprints:Nx},Se=Ux;function cn(n){let t=0,e=0;for(const i of n)t+=i[0],e+=i[1];return[t/n.length,e/n.length]}function Ox(n){let t=0,e=0;for(const i of n){const s=cn(Se.footprints[i].ring);t+=s[0],e+=s[1]}return[t/n.length,e/n.length]}function Fx(n){const t=cn(n);let e=0;for(const i of n)e=Math.max(e,Math.hypot(i[0]-t[0],i[1]-t[1]));return e}function Zn(n,t){const e=cn(n);return n.map(([i,s])=>[e[0]+(i-e[0])*(1-t),e[1]+(s-e[1])*(1-t)])}function Jn(n,t){const e=cn(n);return n.map(([i,s])=>{const r=i-e[0],o=s-e[1],a=Math.hypot(r,o)||1;return[i+r/a*t,s+o/a*t]})}function ae(n,t,e){const i=new ln;if(n.forEach(([r,o],a)=>{const l=-o;a===0?i.moveTo(r,l):i.lineTo(r,l)}),e&&e.length>2){const r=new si;[...e].reverse().forEach(([a,l],c)=>{const h=-l;c===0?r.moveTo(a,h):r.lineTo(a,h)}),i.holes.push(r)}const s=new Pn(i,{depth:t,bevelEnabled:!1,curveSegments:1});return s.rotateX(-Math.PI/2),s.computeVertexNormals(),s}function he(n,t,e=0){const i=new at(n,t);return i.position.y=e,i.castShadow=!0,i.receiveShadow=!0,i}function Fi(n){let t=n[0],e=1/0;for(let i=0;i<n.length;i++){const s=n[(i-1+n.length)%n.length],r=n[i],o=n[(i+1)%n.length],a=s[0]-r[0],l=s[1]-r[1],c=o[0]-r[0],h=o[1]-r[1],f=Math.hypot(a,l)||1,d=Math.hypot(c,h)||1,u=Math.min(1,Math.max(-1,(a*c+l*h)/(f*d))),p=Math.acos(u);p<e&&(e=p,t=r)}return t}function kl(n,t){const e=cn(n);let i=null,s=-1/0;for(let r=0;r<n.length;r++){const o=n[r],a=n[(r+1)%n.length],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c);if(h<4)continue;const f=l/h,d=c/h;let u=-d,p=f;const v=(o[0]+a[0])/2,_=(o[1]+a[1])/2;(v-e[0])*u+(_-e[1])*p<0&&(u=-u,p=-p);const m=u*t[0]+p*t[1],y=m*3+h/50;m>.15&&y>s&&(s=y,i={mid:[v,_],outward:[u,p],tangent:[f,d],length:h})}return i}const zx={centroid:[94.3,-462.76]},Bx=[{route:29,name:"巴公房子",listAddress:"鄱阳街、洞庭街、兰陵路三街交汇围合之处",level:"省级",story:"stories/lihuangpi-poyang/01-bagong.md",role:"placed",parts:[{osmWay:767972191,osmName:"巴诺夫公馆（小巴公）",osmAddress:{street:null,housenumber:null},areaM2:1630.25,local:[[126.57,-500.69],[124.59,-501.57],[122.18,-501.2],[120.1,-499.94],[62.16,-456.82],[101.36,-439.17],[127.56,-496.94],[127.76,-498.71]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1314323878,osmName:"巴诺夫公馆（大巴公）",osmAddress:{street:null,housenumber:null},areaM2:1874.36,local:[[62.16,-456.82],[43.05,-443.28],[43.05,-430.23],[71.54,-405.16],[86.75,-408.98],[101.36,-439.17]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]},{route:27,name:"源泰洋行旧址（原俄国巡捕房）",listAddress:"黎黄陂路8号",level:"省级",story:"stories/lihuangpi-poyang/07-yuantai.md",role:"placed",parts:[{osmWay:1095192368,osmName:"汉口俄国巡捕房旧址",osmAddress:{street:null,housenumber:null},areaM2:293.01,local:[[191.18,-549.75],[177.55,-554.99],[168.55,-544.14],[170.48,-539.16],[185.26,-533.8]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]}]},{route:28,name:"汉口美国海军青年会旧址",listAddress:"黎黄陂路10号",level:"省级",story:"stories/lihuangpi-poyang/06-navy-ymca.md",role:"placed",parts:[{osmWay:1096143703,osmName:"汉口美国海军青年会旧址/武汉基督教青年会组织",osmAddress:{street:null,housenumber:null},areaM2:458.8,local:[[108.67,-593.91],[119.96,-607.61],[140.01,-590.51],[128.2,-577.44]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]},{route:30,name:"俄商新泰茶厂水塔",listAddress:"兰陵路7-5号",level:"省级",story:"stories/lihuangpi-poyang/10-xintai-tea-tower.md",role:"placed",parts:[{osmWay:1318779322,osmName:"汉口俄商新泰茶厂水塔",osmAddress:{street:null,housenumber:null},areaM2:78.78,local:[[125.56,-310.18],[120.16,-302.78],[126.72,-297.32],[132.15,-305.64]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]},{route:33,name:"詹天佑故居",listAddress:"洞庭街65号",level:"国家级",story:"stories/lihuangpi-poyang/03-zhan-tianyou.md",role:"placed",parts:[{osmWay:767972192,osmName:"詹天佑故居",osmAddress:{street:null,housenumber:null},areaM2:513.32,local:[[55.37,-353.75],[53.26,-351.41],[43.81,-340.93],[33.45,-350.13],[20.62,-361.51],[32.18,-374.35],[36.99,-370.08],[39.15,-368.16],[33.98,-362.37],[36.14,-360.47],[41.29,-366.25]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]},{route:38,name:"汉口英商电灯公司旧址",listAddress:"合作路22号（鄱阳街合作路口）",level:"国家级（近代建筑群）",story:"stories/lihuangpi-poyang/15-electric-company.md",role:"placed",parts:[{osmWay:1092815751,osmName:"汉口英商电灯公司旧址",osmAddress:{street:"鄱阳街",housenumber:"56"},areaM2:570.82,local:[[-64.51,-348.98],[-44.67,-371.03],[-25.39,-353.67],[-28.73,-350.48],[-37.21,-358.65],[-47.49,-346.78],[-39.91,-340.14],[-47.24,-332.74]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]},{route:43,name:"八七会议会址",listAddress:"鄱阳街139号",level:"国家级",story:"stories/lihuangpi-poyang/02-87-meeting.md",role:"placed",parts:[{osmWay:1096143710,osmName:"八七会议会址",osmAddress:{street:null,housenumber:null},areaM2:793.21,local:[[121,-513.64],[73.06,-477.78],[65.05,-488.34],[113,-524.19]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]},{route:41,name:"汉口东正教堂",listAddress:"鄱阳街38号",level:"省级",story:"stories/lihuangpi-poyang/04-orthodox-church.md",role:"outside-frame",parts:[{osmWay:1031631415,osmName:"中俄文化交流馆",osmAddress:{street:"鄱阳街",housenumber:"38"},areaM2:188.84,local:[[-89.6,-224.67],[-85.76,-220.5],[-86.01,-214.84],[-90.19,-211.01],[-95.86,-211.25],[-99.7,-215.42],[-99.46,-221.09],[-103.48,-225.43],[-99.29,-229.25],[-95.27,-224.92]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}]}],kx=[{name:"黎黄陂路",osmWay:177632669,highway:"pedestrian",osmWidth:null,shownWidthM:8,widthNote:"OSM 这条路没有 width 标签。所示宽度是按道路等级取的样板默认值，不是实测。走向、弯曲和交叉来自 OSM。",local:[[208.9,-516.31],[155.17,-534.68],[90.52,-587.41],[79.86,-596.12]],wgs84:[[114.3,30.59],[114.3,30.59],[114.29,30.59],[114.29,30.59]]},{name:"鄱阳街",osmWay:177633141,highway:"tertiary",osmWidth:null,shownWidthM:10,widthNote:"OSM 这条路没有 width 标签。所示宽度是按道路等级取的样板默认值，不是实测。走向、弯曲和交叉来自 OSM。",local:[[155.17,-534.68],[141.31,-524.23],[127.68,-512.37],[72.92,-472.28],[29.22,-440.54],[-39.41,-386.9]],wgs84:[[114.3,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{name:"洞庭街",osmWay:177633143,highway:"tertiary",osmWidth:null,shownWidthM:10,widthNote:"OSM 这条路没有 width 标签。所示宽度是按道路等级取的样板默认值，不是实测。走向、弯曲和交叉来自 OSM。",local:[[89.33,-389.04],[155.17,-534.68]],wgs84:[[114.29,30.59],[114.3,30.59]]},{name:"珞珈山街",osmWay:177634327,highway:"residential",osmWidth:null,shownWidthM:6.5,widthNote:"OSM 这条路没有 width 标签。所示宽度是按道路等级取的样板默认值，不是实测。走向、弯曲和交叉来自 OSM。",local:[[-14.83,-478.96],[79.86,-596.12]],wgs84:[[114.29,30.59],[114.29,30.59]]},{name:"兰陵路",osmWay:177634328,highway:"tertiary",osmWidth:null,shownWidthM:10,widthNote:"OSM 这条路没有 width 标签。所示宽度是按道路等级取的样板默认值，不是实测。走向、弯曲和交叉来自 OSM。",local:[[-42.23,-499.47],[-14.83,-478.96],[20.74,-451.74],[29.22,-440.54],[42.85,-425.19],[89.33,-389.04],[98.11,-382.57]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{name:"黄陂村",osmWay:1314323892,highway:"service",osmWidth:null,shownWidthM:4.5,widthNote:"OSM 这条路没有 width 标签。所示宽度是按道路等级取的样板默认值，不是实测。走向、弯曲和交叉来自 OSM。",local:[[90.52,-587.41],[123.09,-626.49]],wgs84:[[114.29,30.59],[114.29,30.59]]}],Hx=[{osmWay:789936153,osmName:null,namedInInventory:!1,areaM2:1190.78,variant:0,shownHeightM:11.55,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[-78.59,-492.58],[-66,-507.66],[-19.21,-469.12],[-31.82,-454.05]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1094938357,osmName:null,namedInInventory:!1,areaM2:1048.46,variant:1,shownHeightM:10.2,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[94.14,-307.53],[78.2,-319.79],[76.34,-323],[75.25,-326.55],[74.97,-329.17],[75.11,-331.79],[92.24,-375.61],[106.14,-370.24],[90.22,-329.48],[103.37,-319.36]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1094938358,osmName:null,namedInInventory:!1,areaM2:848.3,variant:2,shownHeightM:11.55,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[127.68,-327.84],[134.05,-337.25],[104.8,-356.8],[110.7,-365.48],[149.25,-339.7],[143.37,-331.01],[129.8,-311.02],[120.48,-317.24],[114.58,-321.19],[121.78,-331.79]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.3,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1095192369,osmName:null,namedInInventory:!1,areaM2:173.51,variant:0,shownHeightM:12.9,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[190.14,-539.04],[207.63,-532.36],[204.28,-523.72],[186.8,-530.4]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]},{osmWay:1095192375,osmName:null,namedInInventory:!1,areaM2:370.42,variant:0,shownHeightM:7.5,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[190.66,-565.84],[220.62,-554.06],[216.36,-543.37],[186.4,-555.15]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]},{osmWay:1095192395,osmName:null,namedInInventory:!1,areaM2:619.23,variant:2,shownHeightM:7.5,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[147.86,-394.57],[158.4,-387.17],[143.14,-365.75],[109.71,-389.21],[115.53,-397.38],[138.41,-381.31]],wgs84:[[114.3,30.59],[114.3,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1095192396,osmName:null,namedInInventory:!1,areaM2:166.76,variant:0,shownHeightM:8.85,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[138.86,-407.46],[146.54,-397.89],[135.87,-389.47],[128.2,-399.04]],wgs84:[[114.29,30.59],[114.3,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1095192397,osmName:null,namedInInventory:!1,areaM2:453.47,variant:1,shownHeightM:9.2,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[112.58,-434.92],[122.68,-430.61],[124,-433.67],[113.91,-437.98],[116.7,-444.41],[137.39,-435.55],[126.79,-419.53],[119.25,-422.75],[115.66,-414.48],[105.84,-418.69]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1095192398,osmName:null,namedInInventory:!1,areaM2:208.88,variant:2,shownHeightM:11.55,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[104.16,-416.65],[114.24,-412.34],[106.66,-394.85],[96.59,-399.16]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1095192399,osmName:null,namedInInventory:!1,areaM2:915.5,variant:0,shownHeightM:12.9,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[168.88,-448.43],[148.83,-432.35],[118.62,-448.43],[127.17,-468.78]],wgs84:[[114.3,30.59],[114.3,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1095192400,osmName:null,namedInInventory:!1,areaM2:1531.4,variant:1,shownHeightM:7.5,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[195.79,-509.82],[190.89,-497.84],[168.84,-506.72],[166.69,-507.41],[164.44,-507.38],[162.75,-506.84],[161.26,-505.89],[160.07,-504.57],[150.75,-481.75],[182.73,-467.97],[173.25,-457.39],[145.39,-468.6],[143.46,-463.88],[131.97,-468.52],[148.58,-509.21],[150.68,-512.05],[153.21,-514.52],[156.11,-516.56],[159.3,-518.1],[162.82,-519.15],[166.46,-519.61],[170.13,-519.45],[173.73,-518.7]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.29,30.59],[114.29,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]},{osmWay:1095192402,osmName:null,namedInInventory:!1,areaM2:440.25,variant:0,shownHeightM:10.2,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[169.33,-400.95],[149.84,-414.72],[160.57,-429.72],[180.07,-415.95]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]},{osmWay:1095192403,osmName:null,namedInInventory:!1,areaM2:1069,variant:1,shownHeightM:11.55,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[203.51,-365.23],[186.35,-341.25],[156.73,-362.15],[173.89,-386.13]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]},{osmWay:1095192407,osmName:null,namedInInventory:!1,areaM2:2077.71,variant:2,shownHeightM:10.2,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[222.98,-419.66],[224.83,-415.06],[248.31,-406.4],[237.69,-377.98],[206.41,-389.51],[214.16,-410.26],[210.03,-420.51],[189.83,-427.96],[200.43,-456.34],[232.3,-444.59]],wgs84:[[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59]]},{osmWay:1096143704,osmName:"中华基督教信义大楼",namedInInventory:!1,areaM2:838.5,variant:2,shownHeightM:12.9,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[140.54,-582.94],[151.97,-573.62],[155.32,-577.07],[170.83,-565.77],[157.24,-549.38],[148.92,-548.03],[126.53,-564.94]],wgs84:[[114.29,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.3,30.59],[114.29,30.59]]},{osmWay:1096143706,osmName:null,namedInInventory:!1,areaM2:208.48,variant:1,shownHeightM:8.85,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[17.67,-508.41],[30.46,-498.26],[22.45,-488.31],[9.66,-498.46]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1096143707,osmName:null,namedInInventory:!1,areaM2:180.45,variant:2,shownHeightM:10.2,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[102.69,-542.93],[109.87,-537.22],[97.53,-521.91],[90.35,-527.61]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1096143708,osmName:null,namedInInventory:!1,areaM2:528.22,variant:0,shownHeightM:11.55,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[67.27,-567.81],[91.57,-548.03],[80.83,-535.03],[56.54,-554.81]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1096143709,osmName:null,namedInInventory:!1,areaM2:1025.77,variant:1,shownHeightM:12.9,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[89.96,-522.32],[40.16,-484.29],[30.56,-497.17],[79.6,-535.52]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1096143711,osmName:"惠罗公司旧址",namedInInventory:!1,areaM2:473.6,variant:0,shownHeightM:8.85,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[123.18,-551.29],[138.48,-538.91],[138.86,-527.55],[123.73,-514.81],[118.95,-523.21],[128.07,-532.02],[120.87,-538.27],[117.01,-533.8],[111.9,-538.81]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1096143712,osmName:null,namedInInventory:!1,areaM2:747.93,variant:1,shownHeightM:10.2,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[80.84,-586],[95.42,-574.13],[93.75,-571.96],[98.83,-567.75],[100.69,-569.86],[110.91,-561.94],[109.31,-559.64],[114.7,-555.62],[116.31,-558.11],[120.87,-554.54],[111.23,-542.01],[77.49,-569.98],[75.51,-567.56],[69.79,-572.58]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1314323883,osmName:"高氏老宅",namedInInventory:!1,areaM2:363.06,variant:0,shownHeightM:11.55,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[25.12,-403.24],[39.77,-418.51],[49.86,-409.5],[30.76,-389.94],[21.27,-398.91]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]},{osmWay:1314323885,osmName:null,namedInInventory:!1,areaM2:1263.65,variant:2,shownHeightM:7.5,heightNote:"背景房屋。层高不在名录里，高度只为街块体量，不能当成历史建筑。",local:[[64.03,-397.65],[36.99,-370.08],[39.15,-368.16],[41.29,-366.25],[55.37,-353.75],[53.26,-351.41],[66.13,-338.93],[80.22,-383.86]],wgs84:[[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59],[114.29,30.59]]}],Gx={frame:zx,landmarks:Bx,streets:kx,background:Hx};function fo(n,t){const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ca(n,t=1024){const e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d");if(!i)return null;n(i,t);const s=new Ui(e);return s.colorSpace=ze,s.wrapS=Mn,s.wrapT=Mn,s.anisotropy=8,s}function Vx(n,t){n.fillStyle="#b7a496",n.fillRect(0,0,t,t);const e=22,i=5,s=58;let r=0;for(let o=2;o<t;o+=e+i){const a=r%2*((s+i)/2);for(let l=-s;l<t+s;l+=s+i){const c=fo(l+a+r*9,o),h=fo(o+3,l+a),f=124+Math.floor(c*48),d=46+Math.floor(h*22),u=38+Math.floor(c*12),p=l+a;n.fillStyle=`rgb(${f},${d},${u})`,n.fillRect(p,o,s,e),n.fillStyle=`rgba(255,214,186,${.08+c*.1})`,n.fillRect(p+2,o+1,s-4,4),n.fillStyle=`rgba(62,24,18,${.08+(1-c)*.1})`,n.fillRect(p+2,o+e-4,s-4,3)}r+=1}}function Wx(n,t){n.fillStyle="#8f8172",n.fillRect(0,0,t,t);const e=54,i=108;let s=0;for(let r=4;r<t;r+=e+8){const o=s%2*56;for(let a=-i;a<t+i;a+=i+8){const l=fo(a+o,r),c=158+Math.floor(l*36);n.fillStyle=`rgb(${c},${c-10},${c-24})`,n.fillRect(a+o,r,i,e),n.fillStyle=`rgba(255,246,232,${.12+l*.1})`,n.fillRect(a+o+4,r+3,i-10,8),n.fillStyle="rgba(72,58,44,0.16)",n.fillRect(a+o+3,r+e-8,i-8,5)}s+=1}}function Xx(n,t){n.fillStyle="#6a342c",n.fillRect(0,0,t,t);const e=36;let i=0;for(let s=0;s<t+e;s+=e-10){const r=i%2*26;for(let o=-40;o<t+40;o+=48){const a=fo(o+r,s),l=132+Math.floor(a*36);n.fillStyle=`rgb(${l},${Math.floor(l*.4)},${Math.floor(l*.32)})`,n.beginPath(),n.moveTo(o+r,s+e),n.quadraticCurveTo(o+r+24,s+6,o+r+48,s+e),n.lineTo(o+r+42,s+e-8),n.quadraticCurveTo(o+r+24,s+16,o+r+6,s+e-8),n.closePath(),n.fill()}i+=1}}const qx=`
varying vec3 vViewPosition;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float wrap = clamp(dot(geometryNormal, directLight.direction) * 0.5 + 0.5, 0.0, 1.0);
  reflectedLight.directDiffuse += directLight.color * smoothstep(0.0, 0.55, wrap) * BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,Yx=`
varying vec3 vFacadeWorld;
float facadeHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float facadeTint(vec3 p) {
  float h = facadeHash(floor(vec2(p.x + p.z, p.y) * 0.45));
  float wash = facadeHash(floor(p.xz * 0.07));
  return mix(0.84, 1.1, h) * mix(0.94, 1.05, wash);
}
`;function ha(n,t,e=!1){const i=new gn({map:n??void 0,color:t});return i.customProgramCacheKey=()=>e?"bagong-wrap-vary":"bagong-wrap",i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",qx+(e?Yx:"")),e&&(s.vertexShader=s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vFacadeWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.vertexShader=`varying vec3 vFacadeWorld;
`+s.vertexShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= facadeTint(vFacadeWorld);`))},i}const Gr=3.6,vi=2.8,vh=2.2;let Vr=null;function Hl(){return Vr||(Vr={brick:ha(ca(Vx),16777215,!0),stone:ha(ca(Wx,768),16777215),tile:ha(ca(Xx,768),16777215),room:new gn({color:3814446,side:Te}),wood:new gn({color:6048316}),glass:new pm({color:11124936,roughness:.18,metalness:.06,transmission:.16,thickness:.04,transparent:!0,opacity:.86,side:Te,depthWrite:!1,envMapIntensity:1.15,emissive:3229260,emissiveIntensity:.28})},Vr)}function ll(n,t){const e=document.createElement("canvas");e.width=n,e.height=t;const i=e.getContext("2d");return i?{c:e,g:i}:null}function pd(n){const t=new Ui(n);return t.colorSpace=ze,t.wrapS=Mn,t.wrapT=Mn,t.anisotropy=8,t}function jx(n){const t=new Ui(n);return t.colorSpace=ze,t.wrapS=nn,t.wrapT=nn,t.anisotropy=8,t}function mn(n,t){const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function $x(n,t,e,i=!1){const s=n.canvas.width,r=n.canvas.height;n.clearRect(0,0,s,r),n.fillStyle="#efe6d4",n.fillRect(0,0,s,r);const o=new Path2D;t?(o.moveTo(16,r-18),o.lineTo(16,58),o.quadraticCurveTo(s/2,8,s-16,58),o.lineTo(s-16,r-18),o.closePath()):o.rect(14,14,s-28,r-28),n.save(),n.clip(o);const a=n.createLinearGradient(0,0,s,r);i?(a.addColorStop(0,"#d5e2e6"),a.addColorStop(.42,"#a9c0c8"),a.addColorStop(1,"#7f9aa3")):(a.addColorStop(0,"#e4eef0"),a.addColorStop(.42,"#b7cdd2"),a.addColorStop(1,"#8eacb4")),n.fillStyle=a,n.fillRect(0,0,s,r),n.fillStyle="rgba(196,154,96,0.28)",n.fillRect(18,r*.42,s*.28,r*.4),n.fillStyle="rgba(255,248,236,0.55)",n.beginPath(),n.moveTo(24,36),n.lineTo(s*.62,28),n.lineTo(s*.5,70),n.closePath(),n.fill(),n.restore(),n.strokeStyle="#efe6d4",n.lineWidth=5,n.stroke(o),n.lineWidth=3.5;const l=2,c=3;for(let h=1;h<l;h++){const f=14+(s-28)*h/l;n.beginPath(),n.moveTo(f,t?64:16),n.lineTo(f,r-18),n.stroke()}for(let h=1;h<c;h++){const f=(t?62:16)+(r-(t?80:34))*h/c;n.beginPath(),n.moveTo(18,f),n.lineTo(s-18,f),n.stroke()}if(e){n.fillStyle="#3f5c45",n.fillRect(0,16,12,r-30),n.fillRect(s-12,16,12,r-30),n.strokeStyle="rgba(232,224,206,0.45)",n.lineWidth=1;for(let h=22;h<r-20;h+=7)n.beginPath(),n.moveTo(1,h),n.lineTo(11,h),n.moveTo(s-11,h),n.lineTo(s-1,h),n.stroke()}}function Zx(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#c4aa9c",n.fillRect(0,0,t,e);const i=26,s=6,r=68;let o=0;for(let a=3;a<e-2;a+=i+s){const l=o%2*((r+s)/2);for(let c=-r;c<t+r;c+=r+s){const h=c+l+(mn(o,a)-.5)*2,f=mn(h+o*17,a),d=mn(a,h),u=128+Math.floor(f*70),p=38+Math.floor(d*34),v=30+Math.floor(f*18);n.fillStyle=`rgb(${u},${p},${v})`,n.fillRect(h,a,r-1,i),n.fillStyle=`rgba(255,210,176,${.1+f*.16})`,n.fillRect(h+2,a+1,r-6,5),n.fillStyle=`rgba(64,22,16,${.1+(1-f)*.14})`,n.fillRect(h+2,a+i-5,r-6,4)}o+=1}}function Kx(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#8d7d6c",n.fillRect(0,0,t,e);const i=46,s=92;let r=0;for(let o=4;o<e-2;o+=i+8){const a=r%2*48;for(let l=-s;l<t+s;l+=s+8){const c=mn(l+a,o),h=168+Math.floor(c*48);n.fillStyle=`rgb(${h},${h-12},${h-28})`,n.fillRect(l+a,o,s,i),n.fillStyle=`rgba(255,246,230,${.16+c*.12})`,n.fillRect(l+a+3,o+2,s-8,8),n.fillStyle="rgba(70,54,40,0.18)",n.fillRect(l+a+2,o+i-7,s-6,5)}r+=1}}function Jx(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#e6d3b4",n.fillRect(0,0,t,e);for(let i=0;i<28;i++){const s=mn(i*19,4),r=s*t,o=mn(8,i*13)*e,a=n.createRadialGradient(r,o,4,r,o,70+s*80);a.addColorStop(0,`rgba(${190+s*40},${160+s*30},120,0.45)`),a.addColorStop(1,"rgba(230,211,180,0)"),n.fillStyle=a,n.beginPath(),n.ellipse(r,o,80+s*70,50+s*40,s*3,0,Math.PI*2),n.fill()}}function Qx(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#6a3028",n.fillRect(0,0,t,e);const i=34;let s=0;for(let r=0;r<e;r+=i-8){const o=s%2*28;for(let a=-40;a<t+40;a+=52){const l=mn(a+o,r),c=150+Math.floor(l*55);n.fillStyle=`rgb(${c},${Math.floor(c*.38)},${Math.floor(c*.28)})`,n.beginPath(),n.moveTo(a+o,r+i),n.quadraticCurveTo(a+o+26,r+4,a+o+52,r+i),n.lineTo(a+o+46,r+i-6),n.quadraticCurveTo(a+o+26,r+14,a+o+6,r+i-6),n.closePath(),n.fill(),n.fillStyle="rgba(255,220,190,0.18)",n.fillRect(a+o+16,r+12,16,4)}s+=1}}function tv(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#3e464c",n.fillRect(0,0,t,e);let i=0;for(let s=0;s<e;s+=28){const r=i%2*24;for(let o=-30;o<t;o+=46){const a=mn(o,s),l=70+Math.floor(a*40);n.fillStyle=`rgb(${l+8},${l+10},${l+14})`,n.fillRect(o+r,s+4,40,20),n.fillStyle="rgba(220,230,236,0.16)",n.fillRect(o+r+4,s+6,30,4)}i+=1}}function ev(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#8d7a5c",n.fillRect(0,0,t,e);const i=[[.2,.3,.34,"rgba(196,176,132,0.55)"],[.7,.25,.28,"rgba(122,132,78,0.4)"],[.5,.7,.36,"rgba(112,92,64,0.45)"],[.15,.75,.22,"rgba(168,150,110,0.4)"],[.85,.65,.26,"rgba(96,112,70,0.35)"]];for(const[s,r,o,a]of i){const l=n.createRadialGradient(s*t,r*e,8,s*t,r*e,o*t);l.addColorStop(0,a),l.addColorStop(1,"rgba(141,122,92,0)"),n.fillStyle=l,n.beginPath(),n.ellipse(s*t,r*e,o*t,o*e*.7,.4,0,Math.PI*2),n.fill()}}function yh(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#4a4038",n.fillRect(0,0,t,e);const i=86;for(let s=8;s<e+i;s+=i){const r=Math.floor(s/i);for(let o=r%2*40;o<t+i;o+=i){const a=mn(o,s),l=mn(s+5,o+2),c=o+(a-.5)*18,h=s+(l-.5)*14,f=28+a*14,d=20+l*10,u=132+Math.floor(a*58),p=n.createRadialGradient(c-f*.28,h-d*.32,2,c+f*.1,h+d*.1,Math.max(f,d));p.addColorStop(0,`rgb(${u+36},${u+22},${u+6})`),p.addColorStop(.62,`rgb(${u},${u-10},${u-22})`),p.addColorStop(1,`rgb(${Math.floor(u*.45)},${Math.floor(u*.4)},${Math.floor(u*.34)})`),n.fillStyle=p,n.beginPath(),n.ellipse(c,h,f,d,(a-.5)*.8,0,Math.PI*2),n.fill()}}}function nv(n){const t=n.canvas.width,e=n.canvas.height;n.fillStyle="#4f6b34",n.fillRect(0,0,t,e);for(let i=0;i<80;i++){const s=mn(i*3,11),r=mn(i,2)*t,o=mn(9,i)*e,a=["#c5d48a","#7ea24a","#3e5c28","#98b85a","#2f4a22"];n.fillStyle=a[i%a.length],n.globalAlpha=.85,n.beginPath(),n.ellipse(r,o,18+s*28,12+s*16,s*4,0,Math.PI*2),n.fill()}n.globalAlpha=1}const iv=`
varying vec3 vViewPosition;
struct LambertMaterial {
  vec3 diffuseColor;
  float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float wrap = clamp(dot(geometryNormal, directLight.direction) * 0.45 + 0.55, 0.0, 1.0);
  float soft = smoothstep(0.02, 0.42, wrap);
  reflectedLight.directDiffuse += directLight.color * soft * BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,sv=`
#ifdef USE_MAP
  vec3 axis = abs(normalize(vFilmN));
  vec2 filmUv = (axis.y >= axis.x && axis.y >= axis.z)
    ? vFilmPos.xz
    : (axis.x >= axis.z ? vec2(vFilmPos.z, vFilmPos.y) : vec2(vFilmPos.x, vFilmPos.y));
  vec4 sampledDiffuseColor = texture2D(map, filmUv * uScale);
  diffuseColor *= sampledDiffuseColor;
#endif
`;function fi(n,t,e,i=768){const s=new gn({color:16777215,side:e?Te:Mi}),r=ll(i,i);return r&&(n(r.g),s.map=pd(r.c)),s.customProgramCacheKey=()=>"film-world-map",s.onBeforeCompile=o=>{o.uniforms.uScale={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFilmPos;
varying vec3 vFilmN;`).replace("#include <project_vertex>",`#include <project_vertex>
vFilmPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vFilmN = normalize(mat3(modelMatrix) * objectNormal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFilmPos;
varying vec3 vFilmN;
uniform float uScale;`).replace("#include <map_fragment>",sv).replace("#include <lights_lambert_pars_fragment>",iv)},s}let Wr=null;function bi(){if(Wr)return Wr;const n=(e,i)=>{const s=ll(e?160:128,e?220:176),r=new Ae({color:16777215,roughness:.42,metalness:.08,side:Te,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return s&&($x(s.g,e,i),r.map=jx(s.c)),r},t=[9087576,6126136,4019496,7244352].map(e=>{const i=new Ae({color:e,roughness:.92,metalness:0}),s=ll(256,256);return s&&(nv(s.g),i.map=pd(s.c)),i});return Wr={brick:fi(Zx,.62,!1),stone:fi(Kx,.42,!1),plaster:fi(Jx,.18,!1,512),tile:fi(Qx,.7,!0,512),slate:fi(tv,.55,!0,512),court:fi(ev,.06,!0,512),road:fi(yh,.42,!0),walk:fi(yh,.28,!0),rect:n(!1,!1),arch:n(!0,!1),shutter:n(!1,!0),foliage:t},Wr}new Ae({color:2761760,roughness:.92});const Bs=new Ae({color:3025448,roughness:.42,metalness:.62}),rv=new Ae({color:5914674,roughness:.92}),ov=new Ae({color:16048832,emissive:new Gt(12882517),emissiveIntensity:.35,roughness:.28,metalness:.04}),Yn=new xe;function av(n,t,e){const i=e[0]-t[0],s=e[1]-t[1],r=Math.hypot(i,s);if(r<8)return null;const o=i/r,a=s/r;let l=-a,c=o;const[h,f]=n.reduce((p,v)=>[p[0]+v[0],p[1]+v[1]],[0,0]).map(p=>p/n.length),d=(t[0]+e[0])/2,u=(t[1]+e[1])/2;return(d-h)*l+(u-f)*c<0&&(l=-l,c=-c),{tx:o,tz:a,ox:l,oz:c,len:r}}function lv(n,t,e,i,s){const r=[];for(let o=0;o<n.length;o++){const a=av(n,n[o],n[(o+1)%n.length]);if(!a)continue;const{tx:l,tz:c,ox:h,oz:f,len:d}=a,u=(n[o][0]+n[(o+1)%n.length][0])/2,p=(n[o][1]+n[(o+1)%n.length][1])/2,v=Math.max(2,Math.min(9,Math.round(d/4.2))),_=d*.8;for(let m=0;m<v;m++){const y=(m/(v-1)-.5)*_,w=u+l*y,M=p+c*y;for(let S=0;S<t;S++){const b=S===0?1.7:1.15+S*e;if(b>t*e-1.15)continue;let g="rect";S===0&&i&&(g="arch"),r.push({x:w,y:b,z:M,yaw:Math.atan2(h,f),ox:h,oz:f,kind:g})}}}return r}function cv(n,t,e,i,s){t.forEach((r,o)=>{Yn.position.set(r.x,r.y,r.z),Yn.rotation.set(0,r.yaw,0),Yn.scale.set(1,1,1),Yn.updateMatrix(),Yn.translateX(e),Yn.translateY(i),Yn.translateZ(s),Yn.updateMatrix(),n.setMatrixAt(o,Yn.matrix)}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.frustumCulled=!1,n.castShadow=!0,n.receiveShadow=!0}function dn(n,t,e,i,s,r,o){if(!t.length)return;const a=new be(e,i,t.length);cv(a,t,s,r,o),n.add(a)}function hv(n,t,e,i,s,r,o,a=bi()){const l=lv(t,e,i,s);if(!l.length)return;const c=l.filter(x=>x.kind==="rect"),h=l.filter(x=>x.kind==="arch"),f=l.filter(x=>x.kind==="shutter"),d=c.concat(f),u=new Bt(.12,1.78,.28),p=new Bt(1.36,.16,.3),v=new Bt(1.48,.12,.42),_=new sn(.96,1.46);dn(n,d,u,a.stone,-.58,0,.16),dn(n,d,u,a.stone,.58,0,.16),dn(n,d,p,a.stone,0,.88,.17),dn(n,d,v,a.stone,0,-.9,.2),dn(n,c,_,a.rect,0,0,.04),dn(n,f,_,a.shutter,0,0,.04);const m=new Bt(.13,1.35,.3),y=new Bt(1.5,.14,.46),w=new sn(1.05,2.05),M=new Eo(.58,.11,8,18,Math.PI);dn(n,h,m,a.stone,-.58,-.28,.16),dn(n,h,m,a.stone,.58,-.28,.16),dn(n,h,y,a.stone,0,-1.02,.22),dn(n,h,M,a.stone,0,.32,.32),dn(n,h,w,a.arch,0,-.05,.02);const S=c.filter((x,A)=>A%2===0);if(!S.length)return;const b=new Bt(1.2,.08,.55),g=new Bt(1.16,.05,.05);dn(n,S,b,a.stone,0,-1.02,.38),dn(n,S,g,Bs,0,-.78,.6)}const uv=new Ie(.5,.62,1,8),dv=new Bi(1,14,11);function Mh(n,t){const e=new at(uv,rv);return e.scale.set(t,n,t),e.position.y=n/2,e.castShadow=!0,e}function cl(n,t,e,i){const s=new De,r=7;for(let o=0;o<r;o++){const a=new at(dv,n.foliage[(e+o)%n.foliage.length]),l=e*.7+o*2.15,c=t*(o===0?.08:.55);a.position.set(Math.cos(l)*c,i+Math.sin(o*1.9)*t*.42,Math.sin(l)*c);const h=t*(.42+o%3*.1);a.scale.set(h*1.25,h*.85,h*1.05),a.castShadow=!0,a.receiveShadow=!0,s.add(a)}return s}function md(n,t,e,i,s=1){const r=bi(),o=new De,a=(3.8+i%3*.4)*Math.min(s,1.35);o.add(Mh(a,.42*Math.min(s,1.3))),[[.85,.4,2.1],[-.95,2.2,1.9],[.6,3.7,2.2],[-.45,5.1,1.7]].forEach(([h,f,d],u)=>{const p=new De;p.position.y=a*(.62+u*.06),p.rotation.z=h,p.rotation.y=f+i*.15,p.add(Mh(d*s,.14));const v=cl(r,(1.15+u%2*.25)*s,i+u,d*s*.78);p.add(v),o.add(p)});const c=cl(r,1.45*s,i+4,0);c.position.y=a+.2,o.add(c),o.position.set(t,0,e),o.rotation.y=i*.4,n.add(o)}function fv(n,t,e,i){const s=cl(bi(),.7,i,.35);s.position.set(t,0,e),s.rotation.y=i,n.add(s)}function pv(n,t,e,i){const s=new De,r=new at(new Ie(.16,.2,.18,8),Bs);r.position.y=.09;const o=new at(new Ie(.04,.055,3.2,8),Bs);o.position.y=1.75,o.castShadow=!0;const a=new at(new Ie(.025,.025,.62,6),Bs);a.position.set(.22,3.28,0),a.rotation.z=Math.PI/2.35;const l=new at(new Bt(.22,.34,.22),ov);l.position.set(.36,3.02,0);const c=new at(new Ei(.16,.14,4),Bs);c.position.set(.36,3.26,0),c.rotation.y=Math.PI/4,s.add(r,o,a,l,c),s.position.set(t,0,e),s.rotation.y=i,n.add(s)}const mv=new Ss([new tt(.2,0),new tt(.28,.16),new tt(.16,.58),new tt(.21,.9),new tt(.09,1.08)],12),wh=new Bt(.09,.48,.11),Sh=new Bt(.07,.46,.08),gv=new Bi(.11,12,10),_v=new Ie(.17,.17,.022,12),xv=new Ie(.09,.11,.13,12),vv=[3945518,5916216,6966860,4081206,8020558],Eh=vv.map(n=>new gn({color:n})),Xr=new gn({color:2367002}),yv=new gn({color:14136212});function Mv(n,t,e,i,s){const r=new De,o=new at(mv,Eh[s%Eh.length]);o.position.y=.46,o.castShadow=!0;const a=new at(wh,Xr);a.position.set(-.07,.24,.03);const l=new at(wh,Xr);l.position.set(.08,.24,-.02);const c=new at(Sh,o.material);c.position.set(-.24,1.12,0),c.rotation.z=.18;const h=new at(Sh,o.material);h.position.set(.24,1.12,0),h.rotation.z=-.12;const f=new at(gv,yv);f.position.y=1.62;const d=new at(_v,Xr);d.position.y=1.74;const u=new at(xv,Xr);u.position.y=1.82;for(const p of[o,a,l,c,h,f,d,u])p.castShadow=!0;r.add(o,a,l,c,h,f,d,u),r.position.set(t,0,e),r.rotation.y=i+(s%2===0?.4:-.6),n.add(r)}const wv={巴公房子:{kind:"bagong"},俄商新泰茶厂水塔:{kind:"tower"},詹天佑故居:{kind:"listed",spec:"house"},八七会议会址:{kind:"listed",spec:"terrace"},"源泰洋行旧址（原俄国巡捕房）":{kind:"listed",spec:"neutral"},汉口美国海军青年会旧址:{kind:"listed",spec:"neutral"},汉口英商电灯公司旧址:{kind:"listed",spec:"neutral"}};function Sv(n){return wv[n]??{kind:"listed",spec:"neutral"}}const Ev=3.5,bv=4,yi=Ev*bv,Tv=.5,io={sill:.22,spring:2.18,half:.56},Av=[{sill:3.86,head:5.42,half:.46},{sill:7.32,head:8.88,half:.46},{sill:10.58,head:12.14,half:.46}],Rv=[{y:3.18,h:.28,proj:.16},{y:6.48,h:.24,proj:.13},{y:9.64,h:.22,proj:.13}],Cv=[{y0:12.5,y1:12.7,inner:0,outer:.14},{y0:12.7,y1:13.12,inner:0,outer:.58},{y0:13.08,y1:13.3,inner:.04,outer:.26},{y0:13.3,y1:13.86,inner:-.02,outer:.08}],hl=4.4,gd=.45;function Ro(n){let t=0;for(let e=0;e<n.length;e++){const i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t<0}function ys(n,t,e,i){const s=(r,o)=>Math.hypot(r[0]-o[0],r[1]-o[1])<.45;return s(n,e)&&s(t,i)||s(n,i)&&s(t,e)}function ul(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],r=Math.hypot(i,s)||1,o=[i/r,s/r];let a=-o[1],l=o[0];return e||(a=-a,l=-l),{tangent:o,outward:[a,l],length:r}}function Pv(n){const e=n-2.4;if(e<2.2)return[];let i=Math.max(1,Math.round(e/3.9));for(;i>1&&e/i<2.6;)i-=1;const s=e/i;if(s<2.2)return[];const r=[];for(let o=0;o<i;o++){const a=1.2+(o+.5)*s;n>=7&&r.push({x:a,kind:"arch",sill:io.sill,head:io.spring,half:io.half});for(const l of Av)r.push({x:a,kind:"rect",...l})}return r}function Lv(n,t){const e=Ro(n),i=[];for(let s=0;s<n.length;s++){const r=n[s],o=n[(s+1)%n.length];if(t.some(h=>h.some((f,d)=>ys(r,o,f,h[(d+1)%h.length]))))continue;const{tangent:a,outward:l,length:c}=ul(r,o,e);c<1.2||i.push({a:r,b:o,length:c,tangent:a,outward:l,inward:[-l[0],-l[1]],openings:Pv(c)})}return i}function Dv(n,t,e,i){const s=t[0]*i[1]-t[1]*i[0];if(Math.abs(s)<1e-8)return null;const r=((e[0]-n[0])*i[1]-(e[1]-n[1])*i[0])/s;return[n[0]+t[0]*r,n[1]+t[1]*r]}function qr(n,t){const e=Ro(n),i=n.length;return n.map((s,r)=>{const o=n[(r-1+i)%i],a=n[(r+1)%i],l=ul(o,s,e),c=ul(s,a,e),h=[s[0]+l.outward[0]*t,s[1]+l.outward[1]*t],f=[s[0]+c.outward[0]*t,s[1]+c.outward[1]*t],d=Dv(h,l.tangent,f,c.tangent);return d?Math.hypot(d[0]-s[0],d[1]-s[1])>Math.abs(t)*3.4?[(h[0]+f[0])/2,(h[1]+f[1])/2]:d:h})}function Co(n){let t=0,e=0;for(const i of n)t+=i[0],e+=i[1];return[t/n.length,e/n.length]}const Ti={wallH:yi,thick:Tv,arch:io,strings:Rv,cornice:Cv,eave:gd,roofRise:hl},Iv={generateTopUV(n,t,e,i,s){const r=o=>new tt((t[o*3]+t[o*3+2])/Gr,t[o*3+1]/Gr);return[r(e),r(i),r(s)]},generateSideWallUV(n,t,e,i,s,r){const o=a=>new tt((t[a*3]+t[a*3+2])/Gr,t[a*3+1]/Gr);return[o(e),o(i),o(s),o(r)]}};function Nv(n){const t=n.x-n.half,e=n.x+n.half,i=new si;return i.moveTo(t,n.sill),i.lineTo(e,n.sill),i.lineTo(e,n.head),i.lineTo(t,n.head),i.closePath(),i}function Uv(n,t){const e=n.x-n.half,i=n.x+n.half,s=new si;return s.moveTo(e,n.sill),s.lineTo(e,t),s.absarc(n.x,t,n.half,Math.PI,0,!0),s.lineTo(i,n.sill),s.closePath(),s}function ur(n,t,e){const i=new ce().makeBasis(new N(n.tangent[0],0,n.tangent[1]),new N(0,1,0),new N(n.outward[0],0,n.outward[1]));return i.setPosition(n.a[0]+n.tangent[0]*t,e,n.a[1]+n.tangent[1]*t),i}function _d(n,t,e,i=Ti){for(const s of t){const r=new ln;r.moveTo(0,0),r.lineTo(s.length,0),r.lineTo(s.length,i.wallH),r.lineTo(0,i.wallH),r.closePath();for(const l of s.openings)r.holes.push(l.kind==="arch"?Uv(l,l.head):Nv(l));const o=new Pn(r,{depth:i.thick,bevelEnabled:!1,curveSegments:8,UVGenerator:Iv});o.translate(0,0,-i.thick),o.computeVertexNormals();const a=new at(o,e);a.position.set(s.a[0],0,s.a[1]),a.setRotationFromMatrix(ur(s,0,0)),a.castShadow=!0,a.receiveShadow=!0,n.add(a)}}function Ov(n,t){t.forEach((e,i)=>n.setMatrixAt(i,e)),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.frustumCulled=!1,n.castShadow=!0,n.receiveShadow=!0}function oe(n,t,e,i,s,r,o,a){const l=ur(n,t.x+e,t.sill+i),c=new ce().compose(new N(0,0,s),new Bn,new N(r,o,a));return l.multiply(c)}function Me(n,t,e,i,s){if(!i.length)return;const r=new be(t,e,i.length);Ov(r,i),r.castShadow=s,r.receiveShadow=!0,n.add(r)}function Fv(n,t,e,i=Ti){var w;const s=t.flatMap(M=>M.openings.filter(S=>S.kind==="rect").map(S=>({wall:M,opening:S}))),r=t.flatMap(M=>M.openings.filter(S=>S.kind==="arch").map(S=>({wall:M,opening:S}))),o=(((w=s[0])==null?void 0:w.opening.half)??.46)*2,a=.16,l=.07,c=[],h=[],f=[],d=[],u=[],p=[],v=[];for(const{wall:M,opening:S}of s){const b=S.head-S.sill;c.push(oe(M,S,-S.half-.02,b/2,l-a/2,.14,b+.08,a)),c.push(oe(M,S,S.half+.02,b/2,l-a/2,.14,b+.08,a));const g=.09,x=.035;c.push(oe(M,S,-S.half+x/2,b/2,-g/2,x,b-.05,g)),c.push(oe(M,S,S.half-x/2,b/2,-g/2,x,b-.05,g)),h.push(oe(M,S,0,b+.06,l,o+.32,.14,.2)),h.push(oe(M,S,0,b-x/2,-g/2,o-x*2,x,g)),f.push(oe(M,S,0,-.02,.1,o+.36,.12,.36)),f.push(oe(M,S,0,x/2,-g/2,o-x*2,x,g)),d.push(oe(M,S,0,b/2,-g-.012,o-.02,b-.02,1)),u.push(oe(M,S,0,b/2,-g-.04,o-.01,b-.01,1)),p.push(oe(M,S,0,b/2,-g+.012,.035,b-.12,.025)),v.push(oe(M,S,0,b/2,-g+.012,o-.12,.035,.025))}const _=new Bt(1,1,1),m=new sn(1,1);if(Me(n,_,e.stone,c,!0),Me(n,_,e.stone,h,!0),Me(n,_,e.stone,f,!0),Me(n,m,e.glass,d,!1),Me(n,m,e.room,u,!1),Me(n,_,e.wood,p,!0),Me(n,_,e.wood,v,!0),!r.length)return;const y=new Map;for(const M of r){const S=M.opening.head-M.opening.sill,b=`${M.opening.half.toFixed(3)}|${S.toFixed(3)}`,g=y.get(b)??[];g.push(M),y.set(b,g)}for(const M of y.values()){const S=M[0].opening.half,b=M[0].opening.head-M[0].opening.sill,g=S===i.arch.half&&b===i.arch.spring-i.arch.sill,x=g?i.arch.half:S,A=g?i.arch.spring-i.arch.sill:b,R=new ln;R.moveTo(-x,0),R.lineTo(x,0),R.lineTo(x,A),R.absarc(0,A,x,0,Math.PI,!1),R.closePath();const L=new si,U=.1;L.moveTo(-x+U,.08),L.lineTo(-x+U,A),L.absarc(0,A,x-U,Math.PI,0,!0),L.lineTo(x-U,.08),L.closePath(),R.holes.push(L);const H=new Pn(R,{depth:.1,bevelEnabled:!1,curveSegments:10});H.translate(0,0,-.04);const D=new ln;D.moveTo(-x+.04,.04),D.lineTo(-x+.04,A),D.absarc(0,A,x-.04,Math.PI,0,!0),D.lineTo(x-.04,.04),D.closePath();const z=new rr(D),V=[],P=[],k=[],I=[];for(const{wall:W,opening:F}of M)V.push(oe(W,F,0,0,0,1,1,1)),P.push(oe(W,F,0,0,-.12,1,1,1)),k.push(oe(W,F,0,0,-.055,1,1,1)),I.push(oe(W,F,0,-.02,.12,x*2+.4,.12,.4));Me(n,H,e.stone,V,!0),Me(n,z,e.room,P,!1),Me(n,z,e.glass,k,!1),Me(n,_,e.stone,I,!0)}}function zv(n,t,e,i=Ti){const s=t.flatMap(g=>g.openings.filter(x=>x.kind==="rect").map(x=>({wall:g,opening:x}))),r=t.flatMap(g=>g.openings.filter(x=>x.kind==="arch").map(x=>({wall:g,opening:x}))),o=e.stone.clone();o.color.set(13944500);const a=e.glass.clone();a.color.set(4154736),a.transmission=.01,a.opacity=.97,a.roughness=.3,a.emissive.set(1321004),a.emissiveIntensity=.05;const l=new gn({color:1709587,side:Te}),c=[],h=[],f=[],d=[],u=[],p=[],v=[],_=[];for(const{wall:g,opening:x}of s){const A=x.head-x.sill,R=x.half*2,L=.14,U=.15;c.push(oe(g,x,-x.half-L/2,A/2,.032,L,A+.1,.14)),c.push(oe(g,x,x.half+L/2,A/2,.032,L,A+.1,.14)),h.push(oe(g,x,0,A+.065,.036,R+L*2,.13,.14)),f.push(oe(g,x,0,-.06,.15,R+L*2+.16,.13,.46)),p.push(oe(g,x,-x.half+.026,A/2,-U/2,.052,A-.01,U)),p.push(oe(g,x,x.half-.026,A/2,-U/2,.052,A-.01,U)),p.push(oe(g,x,0,A-.026,-U/2,R-.06,.052,U)),p.push(oe(g,x,0,.026,-U/2,R-.06,.052,U)),d.push(oe(g,x,0,A/2,-.052,R-.13,A-.13,1)),u.push(oe(g,x,0,A/2,-.24,R-.03,A-.03,1)),v.push(oe(g,x,0,A/2,-.034,.036,A-.2,.026)),_.push(oe(g,x,0,A/2,-.034,R-.2,.036,.026))}const m=new Bt(1,1,1),y=new sn(1,1);if(Me(n,m,o,c,!0),Me(n,m,o,h,!0),Me(n,m,o,f,!0),Me(n,m,l,p,!0),Me(n,y,a,d,!1),Me(n,y,l,u,!1),Me(n,m,e.wood,v,!0),Me(n,m,e.wood,_,!0),!r.length)return;const w=new Map;for(const g of r){const x=g.opening.head-g.opening.sill,A=`${g.opening.half.toFixed(3)}|${x.toFixed(3)}`,R=w.get(A)??[];R.push(g),w.set(A,R)}const M=.13,S=.16,b=.2;for(const g of w.values()){const x=g[0].opening.half,A=g[0].opening.head-g[0].opening.sill,R=x+M,L=new ln;L.moveTo(-R,-.02),L.lineTo(R,-.02),L.lineTo(R,A),L.absarc(0,A,R,0,Math.PI,!1),L.closePath();const U=new si,H=x-.012;U.moveTo(-H,.02),U.lineTo(-H,A),U.absarc(0,A,H,Math.PI,0,!0),U.lineTo(H,.02),U.closePath(),L.holes.push(U);const D=new Pn(L,{depth:S,bevelEnabled:!1,curveSegments:12}),z=new ln,V=x-.07;z.moveTo(-V,.05),z.lineTo(-V,A),z.absarc(0,A,V,Math.PI,0,!0),z.lineTo(V,.05),z.closePath();const P=new rr(z),k=new ln;k.moveTo(-x+.02,.02),k.lineTo(-x+.02,A),k.absarc(0,A,x-.02,Math.PI,0,!0),k.lineTo(x-.02,.02),k.closePath();const I=new rr(k),W=[],F=[],Z=[],ot=[],X=[],nt=[],lt=[],Mt=[];for(const{wall:rt,opening:Tt}of g)W.push(oe(rt,Tt,0,0,b,1,1,1)),F.push(oe(rt,Tt,0,0,-.26,1,1,1)),Z.push(oe(rt,Tt,0,0,-.12,1,1,1)),ot.push(oe(rt,Tt,0,-.05,.28,x*2+M*2+.16,.14,.5)),X.push(oe(rt,Tt,-x+.03,A*.48,-.08,.05,A*.92,.16)),nt.push(oe(rt,Tt,x-.03,A*.48,-.08,.05,A*.92,.16)),lt.push(oe(rt,Tt,0,(A+x)*.48,-.08,.034,A+x-.16,.024)),Mt.push(oe(rt,Tt,0,A,-.08,x*2-.16,.034,.024));Me(n,D,o,W,!0),Me(n,I,l,F,!1),Me(n,P,a,Z,!1),Me(n,m,o,ot,!0),Me(n,m,l,X,!0),Me(n,m,l,nt,!0),Me(n,m,e.wood,lt,!0),Me(n,m,e.wood,Mt,!0)}}function Yr(n,t,e){return{p:[n.p[0]+(t.p[0]-n.p[0])*e,n.p[1]+(t.p[1]-n.p[1])*e],y:n.y+(t.y-n.y)*e,u:n.u+(t.u-n.u)*e,v:n.v+(t.v-n.v)*e}}function bh(n,t,e,i){const s=t.p[0]-n.p[0],r=t.p[1]-n.p[1],o=n.p[0]-e[0],a=n.p[1]-e[1],l=s*s+r*r,c=2*(o*s+a*r),h=o*o+a*a-i*i,f=c*c-4*l*h;if(l<1e-10||f<0)return[];const d=Math.sqrt(f);return[(-c-d)/(2*l),(-c+d)/(2*l)].filter(u=>u>.002&&u<.998).sort((u,p)=>u-p)}function Bv(n,t,e,i){const s=n[0];for(let r=1;r<n.length-1;r++){const o=n[r],a=n[r+1],l=o.p[0]-s.p[0],c=o.p[1]-s.p[1],h=o.y-s.y,f=a.p[0]-s.p[0],d=a.p[1]-s.p[1],u=a.y-s.y,p=h*d-c*u,v=c*f-l*d,_=l*u-h*f;if(!(Math.abs(v)<1e-5))return s.y-(p*(t-s.p[0])+_*(e-s.p[1]))/v}return i}function Th(n,t,e,i,s){const r=Math.atan2(n.p[1]-e[1],n.p[0]-e[0]);let a=Math.atan2(t.p[1]-e[1],t.p[0]-e[0])-r;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;const l=Math.max(4,Math.ceil(Math.abs(a)/(Math.PI/18))),c=[];for(let h=1;h<l;h++){const f=h/l,d=r+a*f,u=e[0]+Math.cos(d)*i,p=e[1]+Math.sin(d)*i;c.push({p:[u,p],y:Bv(s,u,p,n.y+(t.y-n.y)*f),u:n.u+(t.u-n.u)*f,v:n.v+(t.v-n.v)*f})}return c}function js(n,t,e){if(!t||n.length<3)return n;const i=l=>Math.hypot(l.p[0]-t[0],l.p[1]-t[1])<e-.012;if(n.every(l=>!i(l))&&n.every((l,c)=>bh(l,n[(c+1)%n.length],t,e).length<2))return n;const s=n.findIndex(l=>!i(l));if(s<0)return[];const r=n.slice(s).concat(n.slice(0,s)),o=[];for(let l=0;l<r.length;l++){const c=r[l],h=r[(l+1)%r.length],f=i(c),d=i(h),u=bh(c,h,t,e);if(!f&&!d){if(o.push(c),u.length===2){const p=Yr(c,h,u[0]),v=Yr(c,h,u[1]);o.push(p,...Th(p,v,t,e,n),v)}continue}if(!f&&d){o.push(c),o.push(Yr(c,h,u[0]??1));continue}if(f&&!d){const p=Yr(c,h,u[u.length-1]??0),v=o[o.length-1];v&&o.push(...Th(v,p,t,e,n)),o.push(p)}}const a=[];for(const l of o){const c=a[a.length-1];c&&Math.hypot(c.p[0]-l.p[0],c.p[1]-l.p[1])<.02&&Math.abs(c.y-l.y)<.02||a.push(l)}return a.length>=3?a:[]}const xd=yi+3.6;function Ms(n){const t=Math.min(1,Math.max(0,n/xd));return 1.75+(1.55-1.75)*t}const ks=[{y0:12.5,y1:12.7,proj:.18},{y0:12.7,y1:13.12,proj:.24},{y0:13.08,y1:13.3,proj:.21},{y0:13.3,y1:13.86,proj:.18}],Qn=Ms(ks[ks.length-1].y1)+ks[ks.length-1].proj-.03;function kv(n,t,e){const i=new De;i.position.set(t[0],0,t[1]);const s=xd,r=new at(new Ie(1.92,2.08,1.05,20),e.stone);r.position.y=.52;const o=new at(new Ie(1.55,1.75,s,24),e.brick);o.position.y=s/2;const a=new at(new Ie(1.95,1.95,.32,20),e.stone);a.position.y=yi+3.5;const l=Hv(e.stone),c=new at(new Ss([new tt(1.7,0),new tt(1.9,.45),new tt(1.35,1.35),new tt(.48,2.25),new tt(.06,2.85)],20),e.tile);c.position.y=yi+3.7;const h=new at(new Ie(.03,.055,.38,8),e.wood);h.position.y=yi+6.7;for(const d of[r,o,a,c,h,...l])d.castShadow=!0,d.receiveShadow=!0,i.add(d);const f=Gv();for(let d=0;d<4;d++){const u=d/4*Math.PI*2+.6,p=new at(f,e.stone);p.position.set(Math.cos(u)*1.58,yi*.55,Math.sin(u)*1.58),p.rotation.y=-u+Math.PI/2,p.castShadow=!0;const v=new at(new gs(.2,12),e.room);v.position.set(Math.cos(u)*1.42,p.position.y+.12,Math.sin(u)*1.42),v.rotation.y=p.rotation.y,i.add(p,v)}n.add(i)}function Hv(n){return ks.map(t=>{const e=Ms((t.y0+t.y1)/2),i=e+t.proj,s=e-.08,r=new ln;r.absarc(0,0,i,0,Math.PI*2,!1);const o=new si;o.absarc(0,0,s,0,Math.PI*2,!0),r.holes.push(o);const a=new Pn(r,{depth:t.y1-t.y0,bevelEnabled:!1,curveSegments:64});a.rotateX(-Math.PI/2),a.translate(0,t.y0,0);const l=a.attributes.position,c=new Float32Array(l.count*2);for(let h=0;h<l.count;h++)c[h*2]=Math.atan2(l.getZ(h),l.getX(h))*i/vi,c[h*2+1]=l.getY(h)/vi;return a.setAttribute("uv",new On(c,2)),a.computeVertexNormals(),new at(a,n)})}function Gv(){const n=new ln;n.moveTo(-.32,0),n.lineTo(.32,0),n.lineTo(.32,.68),n.absarc(0,.68,.32,0,Math.PI,!1),n.closePath();const t=new si;t.moveTo(-.2,.08),t.lineTo(-.2,.68),t.absarc(0,.68,.2,Math.PI,0,!0),t.lineTo(.2,.08),t.closePath(),n.holes.push(t);const e=new Pn(n,{depth:.26,bevelEnabled:!1,curveSegments:8});return e.translate(0,-.46,-.12),e}function ua(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],r=Math.hypot(i,s)||1;let o=-s/r,a=i/r;return e||(o=-o,a=-a),[o,a]}function Vv(n,t,e){const i=t.p[0]-n.p[0],s=t.y-n.y,r=t.p[1]-n.p[1],o=e.p[0]-n.p[0],a=e.y-n.y,l=e.p[1]-n.p[1];return{x:s*l-r*a,y:r*o-i*l,z:i*a-s*o}}function vd(n){let t=0;for(let e=0;e<n.length;e++){const i=n[e].p,s=n[(e+1)%n.length].p;t+=i[0]*s[1]-s[0]*i[1]}return Math.abs(t)*.5}function Wv(n,t,e,i){const s=t[0]-n[0],r=t[1]-n[1],o=s*s+r*r||1,a=Math.max(0,Math.min(1,((e[0]-n[0])*s+(e[1]-n[1])*r)/o)),l=n[0]+s*a-e[0],c=n[1]+r*a-e[1];return l*l+c*c>=i*i-1e-4}function Xv(n,t,e){for(const i of n)if(Math.hypot(i.p[0]-t[0],i.p[1]-t[1])<e-.01)return!1;for(let i=0;i<n.length;i++)if(!Wv(n[i].p,n[(i+1)%n.length].p,t,e))return!1;return!0}function Ah(n,t,e,i,s,r){if(i.length<3||vd(i)<.01)return;const o=yn.triangulateShape(i.map(h=>new tt(h.p[0],h.p[1])),[]);if(!o.length)return;const a=Vv(i[o[0][0]],i[o[0][1]],i[o[0][2]]),l=s==="up"?a.y<0:s==="down"?a.y>0:r?a.x*r[0]+a.z*r[1]<0:!1,c=n.length/3;for(const h of i)n.push(h.p[0],h.y,h.p[1]),t.push(h.u,h.v);for(const[h,f,d]of o)l?e.push(c+h,c+d,c+f):e.push(c+h,c+f,c+d)}function qv(n,t,e,i,s,r,o){if(i.length<3||vd(i)<.01)return;const a=yn.triangulateShape(i.map(l=>new tt(l.p[0],l.p[1])),[]);for(const[l,c,h]of a){const f=[i[l],i[c],i[h]];if(!o||Xv(f,o,Qn)){Ah(n,t,e,f,s,r);continue}Ah(n,t,e,js(f,o,Qn),s,r)}}function Rh(n,t,e){return Math.abs(Math.hypot(n.p[0]-t[0],n.p[1]-t[1])-e)<.045}function Yv(n,t,e,i,s){const r=[],o=[],a=[],l=(m,y,w,M,S)=>(r.push(m,y,w),o.push(M,S),r.length/3-1),c=(m,y,w,M)=>{a.push(m,y,w,m,w,M)},h=(m,y,w)=>l(i[0]+Math.cos(m)*y,w,i[1]+Math.sin(m)*y,m,w/vi);for(const m of t)for(let y=0;y<m.length;y++){const w=m[y],M=m[(y+1)%m.length];if(!Rh(w,i,Qn)||!Rh(M,i,Qn))continue;const S=Math.hypot(M.p[0]-w.p[0],M.p[1]-w.p[1]);if(S<.015)continue;const b=Math.atan2(w.p[1]-i[1],w.p[0]-i[0]);let x=Math.atan2(M.p[1]-i[1],M.p[0]-i[0])-b;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;const A=Math.max(4,Math.ceil(S/.06));for(let R=0;R<A;R++){const L=R/A,U=(R+1)/A,H=b+x*L,D=b+x*U,z=w.y+(M.y-w.y)*L,V=w.y+(M.y-w.y)*U,P=Ms(z),k=Ms(V),I=P-.06,W=k-.06,F=P+.11,Z=k+.11,ot=z+.06,X=V+.06,nt=h(H,F,ot),lt=h(D,Z,X),Mt=h(H,F,13.82),rt=h(D,Z,13.82),Tt=h(H,I,ot),Kt=h(D,W,X),Pt=h(H,I,13.82),Vt=h(D,W,13.82);c(nt,lt,rt,Mt),c(Tt,Pt,Vt,Kt),c(Tt,Kt,lt,nt),c(Pt,Mt,rt,Vt)}}const d=14.34,u=2.05;for(const m of e){const y=m.b[0]-m.a[0],w=m.b[1]-m.a[1],M=Math.hypot(y,w);if(M<.2)continue;let S=1/0;for(let F=0;F<=8;F++){const Z=F/8;S=Math.min(S,Math.hypot(m.a[0]+y*Z-i[0],m.a[1]+w*Z-i[1]))}if(S>2.4)continue;const b=m.a[0]-i[0],g=m.a[1]-i[1],x=y*y+w*w,A=2*(b*y+g*w),R=Qn+.04,L=b*b+g*g-R*R,U=A*A-4*x*L;if(U<0)continue;const H=Math.sqrt(U),D=[(-A-H)/(2*x),(-A+H)/(2*x)].filter(F=>F>-.02&&F<1.02);if(!D.length)continue;const z=F=>Math.hypot(m.a[0]+y*F-i[0],m.a[1]+w*F-i[1]),V=D.reduce((F,Z)=>z(Z)<z(F)?Z:F),P=z(Math.min(1,V+.01))>=z(Math.max(0,V-.01))?1:-1,k=Math.max(0,Math.min(1,V+P*u/M));if(Math.abs(k-V)<.01)continue;const I=Math.max(6,Math.ceil(Math.abs(k-V)*M/.08)),W=(F,Z,ot)=>{const X=m.a[0]+y*F+m.n[0]*Z,nt=m.a[1]+w*F+m.n[1]*Z;return l(X,ot,nt,F,ot/vi)};for(let F=0;F<I;F++){const Z=V+(k-V)*F/I,ot=V+(k-V)*(F+1)/I,X=W(Z,.035,d),nt=W(ot,.035,d),lt=W(Z,.035,13.82),Mt=W(ot,.035,13.82),rt=W(Z,-.62,d-.05),Tt=W(ot,-.62,d-.05),Kt=W(Z,-.28,13.82),Pt=W(ot,-.28,13.82);c(X,nt,Mt,lt),c(rt,Tt,nt,X),c(Kt,Pt,Mt,lt)}}if(a.length<3)return;const p=new Ee;p.setAttribute("position",new Xt(r,3)),p.setAttribute("uv",new Xt(o,2)),p.setIndex(a),p.computeVertexNormals();const v=s.clone();v.color.set(14996928),v.side=Te,v.polygonOffset=!0,v.polygonOffsetFactor=-2,v.polygonOffsetUnits=-2;const _=new at(p,v);_.castShadow=!0,_.receiveShadow=!0,n.add(_)}function jv(n,t,e,i,s,r){const o=Ro(t),a=Co(t),l=t.length,c=[],h=[];for(let g=0;g<l;g++){const x=t[g],A=t[(g-1+l)%l],R=t[(g+1)%l],L=e.some(z=>z.some((V,P)=>ys(A,x,V,z[(P+1)%z.length])))||e.some(z=>z.some((V,P)=>ys(x,R,V,z[(P+1)%z.length]))),U=ua(A,x,o),H=ua(x,R,o),D=L?.02:gd;c.push([x[0]+(U[0]+H[0])/2*D,x[1]+(U[1]+H[1])/2*D]),h.push([a[0]+(x[0]-a[0])*.5,a[1]+(x[1]-a[1])*.5])}const f=[],d=[],u=[],p=yi+.08;let v=0;for(let g=0;g<l;g++)v=Math.max(v,Math.hypot(c[g][0]-h[g][0],c[g][1]-h[g][1]));const _=p+Math.min(hl,hl/30*v),m=yi-.02,y=13.42,w=[],M=[];for(let g=0;g<l;g++){const x=(g+1)%l,R=(Math.hypot(c[x][0]-c[g][0],c[x][1]-c[g][1])||.001)/vh,L=Math.hypot(c[g][0]-h[g][0],c[g][1]-h[g][1])/vh,U=ua(t[g],t[x],o),H=[{p:c[g],y:p,u:0,v:0},{p:c[x],y:p,u:R,v:0},{p:h[x],y:_,u:R,v:L},{p:h[g],y:_,u:0,v:L}],D=.18,z=[{p:[t[g][0]-U[0]*D,t[g][1]-U[1]*D],y:m,u:0,v:0},{p:[t[x][0]-U[0]*D,t[x][1]-U[1]*D],y:m,u:R,v:0},{p:c[x],y,u:R,v:.25},{p:c[g],y,u:0,v:.25}],V=[{p:c[g],y:p,u:0,v:0},{p:c[x],y:p,u:R,v:0},{p:c[x],y,u:R,v:.2},{p:c[g],y,u:0,v:.2}],P=js(H,r,Qn);w.push(P),M.push({a:c[g],b:c[x],n:U});const k=W=>r?W.map(F=>{const Z=Math.hypot(F.p[0]-r[0],F.p[1]-r[1]),ot=Math.min(1,Math.max(0,(Z-Qn)/2.4)),X=Math.max(F.y,13.86);return{...F,y:X+(F.y-X)*ot}}):W,I=[[P,"up",void 0],[js(k(z),r,Qn),"down",void 0],[js(k(V),r,Qn),"out",U]];for(const[W,F,Z]of I)qv(f,d,u,W,F,Z,r)}const S=new Ee;S.setAttribute("position",new Xt(f,3)),S.setAttribute("uv",new Xt(d,2)),S.setIndex(u),S.computeVertexNormals();const b=new at(S,i);b.castShadow=!0,b.receiveShadow=!0,n.add(b),r&&Yv(n,w,M,r,s)}function yd(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const f=[];for(let d=0;d<n.length;++d){const u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Ch(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][d]);const p=Ch(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ch(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new On(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){const v=h.getComponent(d,p);a.setComponent(d+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function $v(n){let t=0;for(let e=0;e<n.length;e++)for(let i=e+1;i<n.length;i++)t=Math.max(t,Math.hypot(n[e].p[0]-n[i].p[0],n[e].p[1]-n[i].p[1]));return t}function Ph(n,t,e,i,s,r,o){const a=[],l=[],c=[];let h=0;const f=n.length,d=(p,v,_,m,y)=>(a.push(p,v,_),l.push(m,y),a.length/3-1);for(let p=0;p<f;p++){if(!s(p))continue;const v=(p+1)%f,_=Math.hypot(t[v][0]-t[p][0],t[v][1]-t[p][1])||.001,m=h/vi,y=(h+_)/vi,w=[{p:t[p],y:0,u:m,v:0},{p:t[v],y:0,u:y,v:0},{p:n[v],y:0,u:y,v:1},{p:n[p],y:0,u:m,v:1}],M=js(w,r,o);if(h+=_,M.length<3||$v(M)<.2)continue;const S=a.length/3,b=M.length;for(const A of M)d(A.p[0],e,A.p[1],A.u,e/vi);for(const A of M)d(A.p[0],i,A.p[1],A.u,i/vi);let g=0,x=0;for(const A of M)g+=A.p[0],x+=A.p[1];g/=b,x/=b;for(let A=0;A<b;A++){const R=(A+1)%b,L=M[R].p[0]-M[A].p[0],U=M[R].p[1]-M[A].p[1],H=(M[A].p[0]+M[R].p[0])/2,D=(M[A].p[1]+M[R].p[1])/2,z=L*(D-x)-U*(H-g),V=S+A,P=S+R,k=S+b+R,I=S+b+A;z>=0?c.push(V,P,k,V,k,I):c.push(V,I,k,V,k,P)}for(let A=1;A<b-1;A++)c.push(S+b,S+b+A+1,S+b+A),c.push(S,S+A,S+A+1)}const u=new Ee;return u.setAttribute("position",new Xt(a,3)),u.setAttribute("uv",new Xt(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function po(n,t,e){const i=new at(t,e);i.castShadow=!0,i.receiveShadow=!0,n.add(i)}function Md(n,t,e,i,s,r=Ti){const o=l=>e.some(c=>ys(c.a,c.b,t[l],t[(l+1)%t.length])),a=qr(t,0);for(const l of r.strings){const c=qr(t,l.proj),h=Ms(l.y+l.h/2)-.12;po(n,Ph(a,c,l.y,l.y+l.h,o,s,h),i)}for(const l of r.cornice){const c=qr(t,l.inner),h=qr(t,l.outer),f=Ms((l.y0+l.y1)/2)+.06;po(n,Ph(c,h,l.y0,l.y1,o,s,f),i)}}function wd(n,t,e,i=Ti){const s=[],r=[{y0:0,y1:.46,z0:-.04,z1:.2},{y0:.46,y1:i.arch.spring-.08,z0:-.03,z1:.1},{y0:i.arch.spring-.08,y1:i.arch.spring+.12,z0:-.04,z1:.18}];for(const a of t){const c=a.openings.filter(d=>d.kind==="arch"&&d.sill<1).map(d=>[d.x-d.half,d.x+d.half]),h=[];let f=0;for(const[d,u]of c)d-f>.2&&h.push([f,d]),f=u;a.length-f>.2&&h.push([f,a.length]),c.length||h.push([0,a.length]);for(const[d,u]of h)for(const p of r){const v=new Bt(u-d,p.y1-p.y0,p.z1-p.z0),_=(d+u)/2,m=ur(a,_,(p.y0+p.y1)/2),y=new ce().makeTranslation(0,0,(p.z0+p.z1)/2);v.applyMatrix4(m.multiply(y)),s.push(v)}}if(!s.length)return;const o=yd(s);if(o){po(n,o,e);for(const a of s)a.dispose()}}function Sd(n,t,e,i,s,r=Ti){const o=[],a=t.length;for(let c=0;c<a;c++){const h=t[(c-1+a)%a],f=t[c],d=t[(c+1)%a],u=e.find(w=>ys(w.a,w.b,h,f)),p=e.find(w=>ys(w.a,w.b,f,d));if(!u||!p||s&&Math.hypot(f[0]-s[0],f[1]-s[1])<3.2)continue;let v=u.outward[0]+p.outward[0],_=u.outward[1]+p.outward[1];const m=Math.hypot(v,_)||1;v/=m,_/=m;const y=new Bt(.58,r.wallH,.58);y.translate(f[0]+v*.16,r.wallH/2,f[1]+_*.16),o.push(y)}if(!o.length)return;const l=yd(o);if(l){po(n,l,i);for(const c of o)c.dispose()}}function Zv(n){const t=new De;t.name="bagong-facade";const e=Hl(),i=n.map(l=>l.local).filter(l=>l.length>=3),s=n.find(l=>(l.osmName??"").includes("小巴公")),r=s&&s.local.length>2?Fi(s.local):null;let o=null,a=-1;for(const l of n){const c=l.local;if(c.length<3)continue;const h=i.filter(_=>_!==c),f=Lv(c,h);_d(t,f,e.brick),Md(t,c,f,e.stone,r),wd(t,f,e.stone),Sd(t,c,f,e.stone,r),Fv(t,f,e),jv(t,c,h,e.tile,e.stone,r);const d=Fi(c),u=c.reduce((_,m)=>Math.max(_,Math.hypot(m[0]-d[0],m[1]-d[1])),0),v=((l.osmName??"").includes("小巴公")?1e3:0)+u;v>a&&(a=v,o=d)}return o&&kv(t,o,e),t}const da=3.5,fa=4;function Kv(n){const t=new De;t.name="bagong";const e=bi(),i=fa*da;let s=null,r=-1;for(const o of n){const a=o.local;if(a.length<3)continue;t.add(he(ae(a,i),e.brick)),t.add(he(ae(Jn(a,.26),1.35),e.stone));for(let d=1;d<fa;d++)t.add(he(ae(Jn(a,.22),.26),e.stone,d*da-.08));t.add(he(ae(Jn(a,.32),.16),e.stone,i-.62)),t.add(he(ae(Jn(a,.7),.24),e.stone,i-.42)),t.add(he(ae(Jn(a,.48),.16),e.stone,i-.16)),t.add(he(ae(Jn(a,.16),.5),e.brick,i)),t.add(he(ae(Zn(a,.06),.18),e.tile,i+.62)),hv(t,a,fa,da,!0);const l=Fi(a),c=a.reduce((d,u)=>Math.max(d,Math.hypot(u[0]-l[0],u[1]-l[1])),0),f=((o.osmName??"").includes("小巴公")?1e3:0)+c;f>r&&(r=f,s=l)}return s&&Jv(t,s,i),t}function Jv(n,t,e){const i=bi(),s=e+3.6,r=new at(new Ie(1.55,1.75,s,12),i.brick);r.position.set(t[0],s/2,t[1]),r.castShadow=!0;const o=new at(new Ie(1.95,1.95,.32,12),i.stone);o.position.set(t[0],e+3.5,t[1]);const a=[new tt(1.7,0),new tt(1.9,.45),new tt(1.35,1.35),new tt(.48,2.25),new tt(.06,2.85)],l=new at(new Ss(a,14),i.tile);l.position.set(t[0],e+3.7,t[1]),l.castShadow=!0,n.add(r,o,l);const c=new sn(.55,1.15);for(let h=0;h<4;h++){const f=h/4*Math.PI*2+.5,d=new at(c,i.rect);d.position.set(t[0]+Math.cos(f)*1.62,e*.62,t[1]+Math.sin(f)*1.62),d.rotation.y=Math.atan2(Math.cos(f),Math.sin(f)),n.add(d)}}function Qv(n,t){let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){const r=t[i][1],o=t[s][1];r>n[1]!=o>n[1]&&n[0]<(t[s][0]-t[i][0])*(n[1]-r)/(o-r||1e-6)+t[i][0]&&(e=!e)}return e}function mo(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],r=Math.hypot(i,s)||1,o=[i/r,s/r];let a=-o[1],l=o[0];return e||(a=-a,l=-l),{tangent:o,outward:[a,l],length:r}}function t2(n,t){if(t.windows==="none"||n<3.2)return[];const e=1.15,i=n-e*2;if(i<1.8)return[];let s=Math.max(1,Math.round(i/3.6));for(;s>1&&i/s<2.4;)s-=1;const r=i/s,o=[];for(let a=0;a<s;a++){const l=e+(a+.5)*r;t.archGround&&n>=6.2?o.push({x:l,kind:"arch",sill:t.arch.sill,head:t.arch.spring,half:t.arch.half}):o.push({x:l,kind:"rect",sill:.95,head:Math.min(2.7,t.floorH-.4),half:t.windows==="simple"?.62:.46});for(let c=1;c<t.floors;c++){const h=c*t.floorH+.85,f=h+1.55;if(!(f>t.wallH-.7))if(t.archUpper){const d=Math.min(t.arch.half,.4),u=c*t.floorH+.62,p=u+.92,v=t.wallH-1.42;p+d+.16<v&&o.push({x:l,kind:"arch",sill:u,head:p,half:d})}else o.push({x:l,kind:"rect",sill:h,head:t.windows==="simple"?h+1.85:f,half:t.windows==="simple"?.62:.46})}}return o}function e2(n,t){const e=[];for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],o=mo(s,r,!0);const a=[(s[0]+r[0])/2+o.outward[0]*.25,(s[1]+r[1])/2+o.outward[1]*.25];if(Qv(a,n)){const l=s;s=r,r=l,o=mo(s,r,!0)}o.length<.35||e.push({a:s,b:r,length:o.length,tangent:o.tangent,outward:o.outward,inward:[-o.outward[0],-o.outward[1]],openings:t2(o.length,t)})}return e}function dl(n,t){const e=Ro(n),i=n.length;return n.map((s,r)=>{const o=n[(r-1+i)%i],a=n[(r+1)%i],l=mo(o,s,e),c=mo(s,a,e);return[s[0]+(l.outward[0]+c.outward[0])/2*t,s[1]+(l.outward[1]+c.outward[1])/2*t]})}function n2(n,t,e,i,s){if(i.length<3)return;const r=yn.triangulateShape(i.map(_=>new tt(_.p[0],_.p[1])),[]);if(!r.length)return;const o=n.length/3;for(const _ of i)n.push(_.p[0],_.y,_.p[1]),t.push(_.p[0]/2.2,_.p[1]/2.2);const[a,l,c]=r[0],h=i[l].p[0]-i[a].p[0],f=i[l].p[1]-i[a].p[1],d=i[c].p[0]-i[a].p[0],u=i[c].p[1]-i[a].p[1],v=f*d-h*u<0;for(const[_,m,y]of r)v?e.push(o+_,o+y,o+m):e.push(o+_,o+m,o+y)}function fl(n,t,e,i,s){if(i.length<3)return;const r=new Ee;r.setAttribute("position",new Xt(t,3)),r.setAttribute("uv",new Xt(e,2)),r.setIndex(i),r.computeVertexNormals();const o=new at(r,s);o.castShadow=!0,o.receiveShadow=!0,n.add(o)}function i2(n,t,e,i){const s=t.map(c=>c[0]),r=t.map(c=>c[1]),o=Math.max(...s)-Math.min(...s),a=Math.max(...r)-Math.min(...r),l=new at(new Ei(.5,1,4),i);l.geometry.rotateY(Math.PI/4),l.geometry.translate(0,.5,0),l.position.set((Math.min(...s)+Math.max(...s))/2,e,(Math.min(...r)+Math.max(...r))/2),l.scale.set(o*1.08,2.7,a*1.08),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}function s2(n,t,e,i){const s=[],r=[],o=[],a=dl(t,e.eave),l=e.wallH+.08,c=e.wallH-(e.trim==="quiet"?.34:.22);if(e.roof==="flat"){const p=new ln;p.moveTo(a[0][0],-a[0][1]);for(let m=1;m<a.length;m++)p.lineTo(a[m][0],-a[m][1]);p.closePath();const v=new Pn(p,{depth:.22,bevelEnabled:!1});v.rotateX(-Math.PI/2),v.translate(0,e.wallH-.04,0),v.computeVertexNormals();const _=new at(v,i);_.castShadow=!0,_.receiveShadow=!0,n.add(_);for(let m=0;m<a.length;m++){const y=(m+1)%a.length,w=s.length/3,M=[[a[m],l],[a[y],l],[a[y],c],[a[m],c]];for(const[S,b]of M)s.push(S[0],b,S[1]),r.push(S[0]/2.2,b/2.2);o.push(w,w+1,w+2,w,w+2,w+3)}fl(n,s,r,o,i);return}const h=Co(t),f=t.map(p=>[h[0]+(p[0]-h[0])*.42,h[1]+(p[1]-h[1])*.42]);let d=0;for(let p=0;p<t.length;p++)d=Math.max(d,Math.hypot(a[p][0]-f[p][0],a[p][1]-f[p][1]));const u=l+Math.min(e.roofRise,.16*d+.8);for(let p=0;p<t.length;p++){const v=(p+1)%t.length;n2(s,r,o,[{p:a[p],y:l},{p:a[v],y:l},{p:f[v],y:u},{p:f[p],y:u}]);const _=s.length/3,m=[[a[p],l],[a[v],l],[a[v],c],[a[p],c]];for(const[y,w]of m)s.push(y[0],w,y[1]),r.push(y[0]/2.2,w/2.2);o.push(_,_+1,_+2,_,_+2,_+3)}fl(n,s,r,o,i)}function xn(n,t,e,i,s,r,o,a){const l=ur(n,t.x+e,t.sill+i),c=new ce().compose(new N(0,0,s),new Bn,new N(r,o,a));return l.multiply(c)}function pi(n,t,e,i,s){if(!i.length)return;const r=new be(t,e,i.length);i.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,r.castShadow=s,r.receiveShadow=!0,n.add(r)}function r2(n,t,e){const i=e.glass.clone();i.color.set(3826028),i.transmission=.01,i.opacity=.98,i.roughness=.34,i.emissive.set(1057832),i.emissiveIntensity=.04;const s=new gn({color:15195339}),r=new gn({color:2367002,side:Te}),o=new Bt(1,1,1),a=new sn(1,1),l=[],c=[],h=[],f=[],d=[],u=[],p=[],v=[];for(const _ of t)for(const m of _.openings){if(m.kind!=="rect")continue;const y=m.head-m.sill,w=m.half*2,M=.18,S=.22;d.push(xn(_,m,-m.half-M/2,y/2,.036,M,y+.12,.18)),d.push(xn(_,m,m.half+M/2,y/2,.036,M,y+.12,.18)),u.push(xn(_,m,0,y+.08,.04,w+M*2,.16,.18)),f.push(xn(_,m,0,-.09,.26,w+M*2+.24,.2,.72)),h.push(xn(_,m,-m.half+.03,y/2,-S/2,.06,y,S)),h.push(xn(_,m,m.half-.03,y/2,-S/2,.06,y,S)),h.push(xn(_,m,0,y-.03,-S/2,w-.06,.06,S)),h.push(xn(_,m,0,.03,-S/2,w-.06,.06,S)),l.push(xn(_,m,0,y/2,-.13,w-.16,y-.16,1)),c.push(xn(_,m,0,y/2,-.32,w-.03,y-.03,1)),p.push(xn(_,m,0,y/2,-.1,.032,y-.22,.024)),v.push(xn(_,m,0,y/2,-.1,w-.22,.032,.024))}pi(n,o,s,d,!0),pi(n,o,s,u,!0),pi(n,o,s,f,!0),pi(n,o,r,h,!0),pi(n,a,i,l,!1),pi(n,a,r,c,!1),pi(n,o,e.wood,p,!0),pi(n,o,e.wood,v,!0)}function o2(n,t,e,i){for(const s of t){const r=new Bt(s.length,i,.18),o=new at(r,e),a=ur(s,s.length/2,i/2),l=new ce().makeTranslation(0,0,.06);o.applyMatrix4(a.multiply(l)),o.castShadow=!0,o.receiveShadow=!0,n.add(o)}}function Lh(n,t,e){const i=new De;if(n.length<3)return i;const s=Hl(),r=e2(n,t),o=t.wall==="stone"?s.stone:s.brick,a=t.trim==="quiet"?s.stone.clone():s.stone;t.trim==="quiet"&&a.color.set(12891814),_d(i,r,o,t),Md(i,n,r,a,null,t),t.archGround?wd(i,r,s.stone,t):o2(i,r,a,.72),t.trim==="full"&&Sd(i,n,r,s.stone,null,t),t.windows==="full"&&zv(i,r,s),t.windows==="simple"&&r2(i,r,s);const l=(e??s.tile).clone();return l.side=Te,t.roof==="hip"?i2(i,n,t.wallH,l):s2(i,n,t,l),i}function a2(n){const t=new De,e=Hl(),i=Co(n),s=n.map(([l,c])=>[i[0]+(l-i[0])*.72,i[1]+(c-i[1])*.72]),r=(l,c,h=0)=>{const f=new at(l,c);f.position.y=h,f.castShadow=!0,f.receiveShadow=!0,t.add(f)},o=(l,c)=>{const h=new ln(l.map(([d,u])=>new tt(d,-u))),f=new Pn(h,{depth:c,bevelEnabled:!1});return f.rotateX(-Math.PI/2),f};r(o(n,1.4),e.stone),r(o(s,14.2),e.brick,1.2),r(o(dl(s,.18),.32),e.stone,15.2);const a=15.2+.32;return l2(t,dl(s,.34),a-.04,2.2,e.tile),t}function l2(n,t,e,i,s){const r=Co(t),o=[],a=[],l=[];for(let h=0;h<t.length;h++){const f=t[h],d=t[(h+1)%t.length],u=o.length/3;o.push(f[0],e,f[1],d[0],e,d[1],r[0],e+i,r[1]),a.push(f[0]/2.2,f[1]/2.2,d[0]/2.2,d[1]/2.2,r[0]/2.2,r[1]/2.2),l.push(u,u+1,u+2)}const c=s.clone();c.side=Te,fl(n,o,a,l,c)}function pl(n,t=!1){return t?[{y0:n-.92,y1:n-.62,inner:0,outer:.22},{y0:n-.62,y1:n-.16,inner:0,outer:.4}]:[{y0:n-1.42,y1:n-1.22,inner:0,outer:.12},{y0:n-1.22,y1:n-.82,inner:0,outer:.42},{y0:n-.86,y1:n-.64,inner:.02,outer:.2},{y0:n-.64,y1:n-.16,inner:-.02,outer:.06}]}function ml(n,t){const e=[];for(let i=1;i<n;i++)e.push({y:i*t-.28,h:.24,proj:.18});return e}function c2(n){if(n==="house")return{wallH:7.2,thick:.46,arch:{sill:.28,spring:2.15,half:.52},strings:ml(2,3.6),cornice:pl(7.2),eave:.38,roofRise:2.2,wall:"brick",roof:"hip",archGround:!0,archUpper:!0,floors:2,floorH:3.6,windows:"full",trim:"full"};const t=3,e=3.5,i=t*e;return{wallH:i,thick:.46,arch:Ti.arch,strings:ml(t,e),cornice:pl(i),eave:.36,roofRise:2.4,wall:"brick",roof:"flat",archGround:!1,archUpper:!1,floors:t,floorH:e,windows:"full",trim:"full"}}function h2(n,t,e,i){const r=Math.max(2,Math.round(n/3.4)),o=n;return{wallH:o,thick:.42,arch:Ti.arch,strings:e?ml(r,o/r).map(a=>({...a,h:.3,proj:.28})):[],cornice:e?[{y0:o-1.05,y1:o-.7,inner:0,outer:.28},{y0:o-.7,y1:o-.14,inner:0,outer:.5}]:pl(o,!0),eave:.4,roofRise:2.1,wall:t===2?"stone":"brick",roof:"flat",archGround:!1,archUpper:!1,floors:r,floorH:o/r,windows:e?"simple":"none",trim:"quiet"}}const Ne=Gx;function u2(){const n=new De,t=[],e=new Map,[i,s]=Ne.frame.centroid;n.add(d2(i,s)),n.add(m2()),v2(n),_2(n);for(const d of Ne.landmarks){if(d.role!=="placed")continue;const u=new De;u.name=d.name,u.userData.landmark=d.name;const p=Sv(d.name);if(p.kind==="bagong"){const m=new URLSearchParams(location.search).get("model")==="classic";u.add(m?Kv(d.parts):Zv(d.parts))}else p.kind==="tower"?u.add(a2(d.parts[0].local)):u.add(Lh(d.parts[0].local,c2(p.spec)));const _=new Cn().setFromObject(u).getCenter(new N);e.set(d.name,_),n.add(u),t.push(u)}const r=Ne.landmarks.find(d=>d.name==="巴公房子");let o=1/0,a=-1/0;for(const d of(r==null?void 0:r.parts)??[])for(const[u,p]of d.local)o=Math.min(o,u),a=Math.max(a,p);const l=o-78,c=a+108;for(const d of Ne.background){const u=new De,p=d.local,v=p.reduce((S,b)=>[S[0]+b[0],S[1]+b[1]],[0,0]),_=v[0]/p.length,m=v[1]/p.length,w=Math.hypot(_-i,m-s)<220||Math.hypot(_-l,m-c)<460,M=d.osmWay===1314323885?bi().slate:void 0;u.add(Lh(p,h2(d.shownHeightM,d.variant,w),M)),n.add(u)}const h=new Ys(16773330,2.45);h.position.set(i-70,36,s+70),h.target.position.set(i,0,s),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.camera.near=30,h.shadow.camera.far=420,h.shadow.camera.left=-120,h.shadow.camera.right=120,h.shadow.camera.top=120,h.shadow.camera.bottom=-120,h.shadow.bias=-45e-5,h.shadow.normalBias=.04,h.shadow.radius=3,n.add(h,h.target),n.add(new ju(12176352,9072728,.32));const f=new Ys(12965094,.14);return f.position.set(i+120,80,s-40),n.add(f),{root:n,pick:t,focus:e}}function d2(n,t){const e=new sn(1500,1500),i=new at(e,bi().court);return i.rotation.x=-Math.PI/2,i.position.set(n,-.06,t),i.receiveShadow=!0,i}function f2(n,t,e,i){const s=[],r=t-e/2,o=t+e/2;for(let l=0;l<n.length-1;l++){const c=n[l][0],h=n[l][1],f=n[l+1][0],d=n[l+1][1],u=Math.hypot(f-c,d-h);if(u<.4)continue;const p=-(d-h)/u,v=(f-c)/u;for(const _ of[1,-1])s.push(c+p*r*_,i,h+v*r*_,c+p*o*_,i,h+v*o*_,f+p*o*_,i,d+v*o*_),s.push(c+p*r*_,i,h+v*r*_,f+p*o*_,i,d+v*o*_,f+p*r*_,i,d+v*r*_)}const a=new Ee;return a.setAttribute("position",new Xt(s,3)),a.computeVertexNormals(),a}function Dh(n,t,e,i){const s=[],r=[];for(const a of n){let l=0;for(let c=0;c<a.length-1;c++){const h=a[c][0],f=a[c][1],d=a[c+1][0],u=a[c+1][1],p=Math.hypot(d-h,u-f);if(p<.4)continue;const v=(d-h)/p,m=-((u-f)/p)*t,y=v*t;if(s.push(h+m,e,f+y,h-m,e,f-y,d+m,e,u+y),s.push(h-m,e,f-y,d-m,e,u-y,d+m,e,u+y),i){const w=l/i,M=(l+p)/i,S=t*2/i;r.push(w,0,w,S,M,0,w,S,M,S,M,0)}l+=p}}const o=new Ee;return o.setAttribute("position",new Xt(s,3)),r.length&&o.setAttribute("uv",new Xt(r,2)),o.computeVertexNormals(),o}function p2(n){const t=n.shownWidthM/2;let e=1/0;const i=s=>{for(let r=0;r<s.length;r++){const o=s[r],a=s[(r+1)%s.length];for(let l=0;l<n.local.length-1;l++)for(let c=0;c<=4;c++){const h=c/4,f=[o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h];e=Math.min(e,Ed(f[0],f[1],n.local[l],n.local[l+1]))}}};for(const s of Ne.landmarks)if(s.role==="placed")for(const r of s.parts)i(r.local);for(const s of Ne.background)i(s.local);return Math.max(0,Math.min(2.4,e-t-.28))}function m2(){const n=new De,t=bi();for(const e of Ne.streets){const i=e.shownWidthM/2,s=new at(Dh([e.local],i+p2(e),.03),t.walk),r=new at(Dh([e.local],i,.07,5.2),t.road),o=new at(f2(e.local,i,.42,.11),t.stone);for(const a of[s,r,o])a.receiveShadow=!0,a.castShadow=!1;n.add(s,r,o)}return n}const g2=new Set(["鄱阳街","兰陵路","洞庭街","黎黄陂路"]);function _2(n){let t=0;for(let e=-20;e<=160;e+=16)for(let i=-400;i<=-300;i+=16){const s=(pa(e,i)-.5)*7,r=(pa(i+3,e)-.5)*7,o=e+s,a=i+r;if(Hs(o,a)||x2(o,a,5)||pa(Math.round(o),Math.round(a))<.45)continue;const c=a>-350?1.55:1.25;md(n,o,a,80+t,c),t+=1}}function pa(n,t){const e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function x2(n,t,e){for(const i of Ne.streets){const s=i.shownWidthM/2+e,r=i.local;for(let o=0;o<r.length-1;o++)if(Ed(n,t,r[o],r[o+1])<s)return!0}return!1}function Ed(n,t,e,i){const s=i[0]-e[0],r=i[1]-e[1],o=s*s+r*r||1e-6,a=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*r)/o)),l=e[0]+s*a-n,c=e[1]+r*a-t;return Math.hypot(l,c)}function v2(n){let t=0,e=0;for(const i of Ne.streets){if(!g2.has(i.name))continue;const s=i.local,r=i.shownWidthM/2+1.6;for(let o=0;o<s.length-1;o++){const a=Math.hypot(s[o+1][0]-s[o][0],s[o+1][1]-s[o][1]);if(a<8)continue;const l=(s[o+1][0]-s[o][0])/a,c=(s[o+1][1]-s[o][1])/a,h=Math.atan2(l,c),f=Math.floor(a/18);for(let p=1;p<=f;p++){const v=p/(f+1),_=s[o][0]+(s[o+1][0]-s[o][0])*v,m=s[o][1]+(s[o+1][1]-s[o][1])*v,y=t%2===0?1:-1,w=_+-c*r*y,M=m+l*r*y;Hs(w,M)||md(n,w,M,t+3);const S=_+-c*(r+4.2)*y,b=m+l*(r+4.2)*y;Hs(S,b)||fv(n,S,b,t+11),t+=1}if(i.name!=="鄱阳街"&&i.name!=="兰陵路"&&i.name!=="洞庭街")continue;const d=Math.floor(a/32);for(let p=1;p<=d;p++){const v=p/(d+1),_=s[o][0]+(s[o+1][0]-s[o][0])*v,m=s[o][1]+(s[o+1][1]-s[o][1])*v,y=_+-c*(r-.4),w=m+l*(r-.4);Hs(y,w)||pv(n,y,w,h+Math.PI)}if(e>=16||i.name!=="鄱阳街"&&i.name!=="兰陵路")continue;const u=Math.max(1,Math.floor(a/28));for(let p=1;p<=u&&e<16;p++){const v=(p+.35)/(u+1),_=s[o][0]+(s[o+1][0]-s[o][0])*v,m=s[o][1]+(s[o+1][1]-s[o][1])*v,y=p%2===0?1:-1,w=i.shownWidthM*.28,M=_+-c*w*y,S=m+l*w*y;Hs(M,S)||(Mv(n,M,S,h,e),e+=1)}}}}function Hs(n,t){for(const e of Ne.landmarks)if(e.role==="placed"){for(const i of e.parts)if(Ih(n,t,i.local))return!0}for(const e of Ne.background)if(Ih(n,t,e.local))return!0;return!1}function Ih(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[s][0],a=e[s][1],l=e[r][0],c=e[r][1];a>t!=c>t&&n<(l-o)*(t-a)/(c-a||1e-6)+o&&(i=!i)}return i}const Nh=new URLSearchParams(location.search).has("still"),ts=new URLSearchParams(location.search).get("shot"),Uh=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Oh(n){return n*n*(3-2*n)}function y2(n){const[t,e]=Ne.frame.centroid,i=T2(),s=new N(i.mx,8,i.mz),r={pos:new N(i.minX-78,26,i.maxZ+108),target:s.clone().setY(5)},o={pos:new N(t+6,172,e+16),target:new N(t,4,e)},a={pos:new N(i.minX-36,86,i.maxZ+64),target:s.clone()},l=W(s),c=or(),h=new Dl;h.background=new Gt(14011320),h.fog=new wo(12964052,90,380),h.add(A2(t,e));const f=new on(32,1,.4,2e3),d=u2();h.add(d.root);const u=new hd({antialias:!0});if(!u.getContext())throw n.innerHTML='<p class="fallback">此浏览器无法显示三维模型。</p>',new Error("WebGL unavailable");u.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),u.shadowMap.enabled=!0,u.toneMapping=Mo,u.toneMappingExposure=1.05,u.outputColorSpace=ze,n.appendChild(u.domElement);const p=new dd(f,u.domElement);p.enableDamping=!0,p.dampingFactor=.08,p.maxPolarAngle=Math.PI/2-.05,p.minDistance=18,p.maxDistance=260,p.zoomSpeed=.7,p.rotateSpeed=.55,p.touches.ONE=gi.ROTATE,p.touches.TWO=gi.DOLLY_PAN;const v=new Map;for(const F of Zs)v.set(F.name,F.id);const _=new Map;for(const[F,Z]of v)_.set(Z,F);const m={onChange(){},select(F){if(m.onChange(F),document.body.classList.toggle("is-open",!!F),!F){A(r,1.1);return}const Z=_.get(F),ot=Z?d.focus.get(Z):void 0;if(!ot)return;const X=r.pos.clone().sub(ot);X.y=0,X.lengthSq()<1&&X.set(-1,0,1),X.setLength(78);const nt=ot.clone().add(X);nt.y=16,A({pos:nt,target:ot.clone().setY(Math.min(ot.y,8))},1.15)},setHovered(F){u.domElement.style.cursor=F?"pointer":""},settle(){A(r,1.2)}},y=new Ku,w=new tt;let M=0,S=0,b=!1;u.domElement.addEventListener("pointerdown",F=>{M=F.clientX,S=F.clientY,b=!1}),u.domElement.addEventListener("pointermove",F=>{Math.hypot(F.clientX-M,F.clientY-S)>5&&(b=!0)}),u.domElement.addEventListener("pointerup",F=>{if(b||Math.hypot(F.clientX-M,F.clientY-S)>5)return;const Z=u.domElement.getBoundingClientRect();w.x=(F.clientX-Z.left)/Z.width*2-1,w.y=-((F.clientY-Z.top)/Z.height)*2+1,y.setFromCamera(w,f);const ot=y.intersectObjects(d.pick,!0);for(const X of ot){let nt=X.object;for(;nt;){const lt=nt.userData.landmark;if(lt){const Mt=v.get(lt);Mt&&m.select(Mt);return}nt=nt.parent}}});function g(){const F=n.clientWidth||window.innerWidth,Z=n.clientHeight||window.innerHeight;f.aspect=F/Math.max(Z,1),f.updateProjectionMatrix(),u.setSize(F,Z,!1)}g(),window.addEventListener("resize",g),new ResizeObserver(()=>g()).observe(n);let x=null;function A(F,Z){if(Uh||Nh){f.position.copy(F.pos),p.target.copy(F.target),p.update(),x=null,p.enabled=!0;return}x={t:0,dur:Z,from:{pos:f.position.clone(),target:p.target.clone()},to:F},p.enabled=!1}function R(F){f.position.copy(F.pos),p.target.copy(F.target)}const L=document.createElement("div");L.id="block-cue",L.innerHTML="<p>巴公房子历史街区</p><span>鄱阳街 · 洞庭街 · 兰陵路</span>",n.appendChild(L);const U=[{at:0,pose:o},{at:1.5,pose:o},{at:5.2,pose:a,hideCue:!0},{at:8.6,pose:l},{at:11.2,pose:r}];Nh||Uh?(L.remove(),R(ts==="close"?c:ts==="front"?E2():ts==="main"?b2():ts==="oblique"?Td():ts==="roads"?{pos:new N(t-20,120,e+90),target:new N(t,0,e)}:ts==="street"?l:r),p.enabled=!0,p.update()):(R(o),p.enabled=!1,R2(()=>z()));let H=0,D=!1;function z(){H=performance.now()/1e3,D=!0}const V=new Ju;function P(){var Z;const F=Math.min(V.getDelta(),.05);if(D){const ot=performance.now()/1e3-H;let X=U[0],nt=U[U.length-1];for(let rt=0;rt<U.length-1;rt++)if(ot>=U[rt].at&&ot<=U[rt+1].at){X=U[rt],nt=U[rt+1];break}const lt=Math.max(.001,nt.at-X.at),Mt=Oh(Math.min(1,(ot-X.at)/lt));f.position.lerpVectors(X.pose.pos,nt.pose.pos,Mt),p.target.lerpVectors(X.pose.target,nt.pose.target,Mt),(X.hideCue||ot>4.2)&&L.classList.add("is-gone"),ot>=U[U.length-1].at&&(D=!1,p.enabled=!0,R(r),L.remove())}else if(x){x.t+=F;const ot=Oh(Math.min(1,x.t/x.dur));f.position.lerpVectors(x.from.pos,x.to.pos,ot),p.target.lerpVectors(x.from.target,x.to.target,ot),x.t>=x.dur&&(x=null,p.enabled=!0)}else p.update();u.render(h,f),n.classList.contains("is-ready")||(n.classList.add("is-ready"),(Z=document.getElementById("boot"))==null||Z.remove(),window.setTimeout(I,50)),requestAnimationFrame(P)}requestAnimationFrame(P);let k=!1;function I(){if(k)return;k=!0;const F=new vs(u);h.environment=F.fromScene(new fd,.04).texture,h.environmentIntensity=.16,F.dispose()}return m;function W(F){const Z=Ne.streets.find(bt=>bt.name==="鄱阳街"),ot=(Z==null?void 0:Z.local)??[];if(ot.length<2)return{pos:r.pos.clone().setY(6),target:F};let X=0,nt=1/0;for(let bt=0;bt<ot.length;bt++){const vt=Math.hypot(ot[bt][0]-t,ot[bt][1]-e);vt<nt&&(nt=vt,X=bt)}const lt=ot[X],Mt=ot[Math.min(ot.length-1,X+1)],rt=ot[Math.max(0,X-1)],Tt=bt=>M2((lt[0]+bt[0])/2,(lt[1]+bt[1])/2,48),Kt=Tt(Mt)>=Tt(rt)?Mt:rt,Pt=F.x-lt[0],Vt=F.z-lt[1],qt=Math.hypot(Pt,Vt)||1,it=Kt[0]-lt[0],ct=Kt[1]-lt[1],pt=Math.hypot(it,ct)||1;return{pos:new N(lt[0]-Pt/qt*.35,1.62,lt[1]-Vt/qt*.35),target:new N(lt[0]+it/pt*42+Pt/qt*5,3.2,lt[1]+ct/pt*42+Vt/qt*5)}}}function M2(n,t,e){let i=0;const s=go();for(const r of s){let o=0,a=0;for(const l of r)o+=l[0],a+=l[1];o/=r.length,a/=r.length,Math.hypot(o-n,a-t)<e&&(i+=1)}return i}function go(){const n=[];for(const t of Ne.landmarks)if(t.role==="placed")for(const e of t.parts)n.push(e.local);for(const t of Ne.background)n.push(t.local);return n}function _o(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[s][0],a=e[s][1],l=e[r][0],c=e[r][1];a>t!=c>t&&n<(l-o)*(t-a)/(c-a||1e-6)+o&&(i=!i)}return i}function so(n,t,e,i,s){for(let r=1;r<12;r++){const o=r/12;if(_o(n+(e-n)*o,t+(i-t)*o,s))return!0}return!1}function bd(n,t,e){let i=1/0;for(let s=0;s<e.length;s++){const r=e[s],o=e[(s+1)%e.length],a=o[0]-r[0],l=o[1]-r[1],c=a*a+l*l||1,h=Math.max(0,Math.min(1,((n-r[0])*a+(t-r[1])*l)/c));i=Math.min(i,Math.hypot(n-(r[0]+a*h),t-(r[1]+l*h)))}return i}function or(){const n=Ne.landmarks.find(l=>l.name==="巴公房子"),t=(n==null?void 0:n.parts)??[];let e=Ne.frame.centroid;const i=[];for(const l of t){(l.osmName??"").includes("小巴公")&&l.local.length>2&&(e=Fi(l.local));const c=l.local;for(let h=0;h<c.length;h++){const f=c[h],d=c[(h+1)%c.length],u=Math.hypot(d[0]-f[0],d[1]-f[1]);u<30||i.push({x:(f[0]+d[0])/2,z:(f[1]+d[1])/2,len:u})}}const s=t.map(l=>l.local),r=go().filter(l=>!s.includes(l));let o=-1,a={pos:new N(e[0]-44,4.6,e[1]+5),target:new N(e[0],7.6,e[1])};for(let l=0;l<360;l+=6){const c=l*Math.PI/180;for(const h of[36,44]){const f=e[0]+Math.cos(c)*h,d=e[1]+Math.sin(c)*h;if(s.some(y=>_o(f,d,y))||r.some(y=>_o(f,d,y)))continue;const u=s.reduce((y,w)=>Math.min(y,bd(f,d,w)),1/0);if(u<14)continue;const p=w2(f,d);if(p>7||r.some(y=>so(f,d,e[0],e[1],y)))continue;let v=0,_={x:e[0],z:e[1]};for(const y of i)r.some(M=>so(f,d,y.x,y.z,M))||s.some(M=>so(f,d,y.x,y.z,M))||y.len<=v||(v=y.len,_=y);if(v<36)continue;const m=v*3-p*6+u*.2-Math.abs(h-40);m<=o||(o=m,a={pos:new N(f,4.6,d),target:new N(_.x*.5+e[0]*.5,7.6,_.z*.5+e[1]*.5)})}}return a}function w2(n,t){let e=1/0;for(const i of Ne.streets){const s=i.local;for(let r=0;r<s.length-1;r++)e=Math.min(e,bd(n,t,[s[r],s[r+1]]))}return e}function ar(){var n;return((n=Ne.landmarks.find(t=>t.name==="巴公房子"))==null?void 0:n.parts)??[]}function Gl(n){let t=0;for(let e=0;e<n.length;e++){const i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t<0}function xo(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],r=Math.hypot(i,s)||1;let o=-s/r,a=i/r;return e||(o=-o,a=-a),{len:r,ox:o,oz:a,mx:(n[0]+t[0])/2,mz:(n[1]+t[1])/2}}function S2(n,t,e){for(const i of e)for(let s=0;s<i.length;s++){const r=i[s],o=i[(s+1)%i.length];if((Math.hypot(n[0]-r[0],n[1]-r[1])<.4&&Math.hypot(t[0]-o[0],t[1]-o[1])<.4||Math.hypot(n[0]-o[0],n[1]-o[1])<.4&&Math.hypot(t[0]-r[0],t[1]-r[1])<.4)&&(r!==n||o!==t))return!0}return!1}function E2(){const t=ar().map(s=>s.local);let e=null;for(const s of t){const r=Gl(s),o=t.filter(a=>a!==s);for(let a=0;a<s.length;a++){const l=s[a],c=s[(a+1)%s.length];if(S2(l,c,o))continue;const h=xo(l,c,r);(!e||h.len>e.len)&&(e={a:l,b:c,ox:h.ox,oz:h.oz,len:h.len})}}if(!e)return or();const i=go().filter(s=>!t.includes(s));for(const s of[.75,.8,.7,.85,.62])for(const r of[28,32,24]){const o=e.a[0]+(e.b[0]-e.a[0])*s,a=e.a[1]+(e.b[1]-e.a[1])*s,l=o+e.ox*r,c=a+e.oz*r;if(!go().some(h=>_o(l,c,h))&&!i.some(h=>so(l,c,o,a,h)))return{pos:new N(l,8.8,c),target:new N(o,7.4,a)}}return or()}function b2(){var c;const n=ar().find(h=>(h.osmName??"").includes("小巴公")),t=(n==null?void 0:n.local)??((c=ar()[0])==null?void 0:c.local)??[];if(t.length<3)return or();const e=Fi(t),i=Gl(t);let s=null;for(let h=0;h<t.length;h++){const f=t[h],d=t[(h+1)%t.length],u=Math.hypot(f[0]-e[0],f[1]-e[1])<.4||Math.hypot(d[0]-e[0],d[1]-e[1])<.4,p=Math.hypot(d[0]-f[0],d[1]-f[1]);if(!u||p<40)continue;const v=xo(f,d,i);s={a:f,b:d,ox:v.ox,oz:v.oz}}if(!s)return Td();const r=.78,o=30,a=s.a[0]+(s.b[0]-s.a[0])*r,l=s.a[1]+(s.b[1]-s.a[1])*r;return{pos:new N(a+s.ox*o,18.2,l+s.oz*o),target:new N(e[0]*.62+a*.38,12.2,e[1]*.62+l*.38)}}function Td(){var u;const n=ar().find(p=>(p.osmName??"").includes("小巴公")),t=(n==null?void 0:n.local)??((u=ar()[0])==null?void 0:u.local)??[];if(t.length<3)return or();const e=Fi(t);let i=t.findIndex(p=>p[0]===e[0]&&p[1]===e[1]);i<0&&(i=0);const s=Gl(t),r=t[(i-1+t.length)%t.length],o=t[(i+1)%t.length],a=xo(r,e,s),l=xo(e,o,s);let c=a.ox+l.ox,h=a.oz+l.oz;const f=Math.hypot(c,h)||1;c/=f,h/=f;const d=34;return{pos:new N(e[0]+c*d,7.2,e[1]+h*d),target:new N(e[0]*.72+a.mx*.28,10.5,e[1]*.72+a.mz*.28)}}function T2(){let n=1/0,t=-1/0,e=1/0,i=-1/0;const s=Ne.landmarks.find(r=>r.name==="巴公房子");for(const r of(s==null?void 0:s.parts)??[])for(const[o,a]of r.local)n=Math.min(n,o),t=Math.max(t,o),e=Math.min(e,a),i=Math.max(i,a);if(!Number.isFinite(n)){const[r,o]=Ne.frame.centroid;return{minX:r,maxX:r,minZ:o,maxZ:o,mx:r,mz:o}}return{minX:n,maxX:t,minZ:e,maxZ:i,mx:(n+t)/2,mz:(e+i)/2}}function A2(n,t){const e=new ri({side:Je,depthWrite:!1,fog:!1,toneMapped:!0,vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vDir = world.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vDir;
      void main() {
        vec3 dir = normalize(vDir);
        float h = dir.y;
        vec3 zenith = vec3(0.28, 0.48, 0.72);
        vec3 mid = vec3(0.48, 0.68, 0.84);
        vec3 horizon = vec3(0.64, 0.74, 0.80);
        vec3 col = mix(horizon, mid, smoothstep(-0.05, 0.08, h));
        col = mix(col, zenith, smoothstep(0.04, 0.38, h));
        float wave = sin(dir.x * 6.0 + dir.z * 2.4) * sin(dir.z * 5.0 - dir.x * 1.6);
        float cloud = smoothstep(0.05, 0.55, wave * 0.5 + 0.5);
        float band = smoothstep(0.0, 0.08, h) * (1.0 - smoothstep(0.45, 0.8, h));
        col = mix(col, vec3(0.96, 0.95, 0.92), cloud * band * 0.85);
        gl_FragColor = vec4(col, 1.0);
      }
    `});e.fog=!1;const i=new at(new Bi(480,24,16),e);return i.position.set(n,0,t),i.frustumCulled=!1,i}function R2(n){if(!document.getElementById("intro")){n();return}const t=new MutationObserver(()=>{document.getElementById("intro")||(t.disconnect(),n())});t.observe(document.body,{childList:!0})}class gl extends xe{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new tt(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}}const es=new N,Fh=new ce,zh=new ce,Bh=new N,kh=new N;class C2{constructor(t={}){const e=this;let i,s,r,o;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(p,v){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Fh.copy(v.matrixWorldInverse),zh.multiplyMatrices(v.projectionMatrix,Fh),h(p,p,v),this.sortObjects&&u(p)},this.setSize=function(p,v){i=p,s=v,r=i/2,o=s/2,l.style.width=p+"px",l.style.height=v+"px"};function c(p){p.isCSS2DObject&&(p.element.style.display="none");for(let v=0,_=p.children.length;v<_;v++)c(p.children[v])}function h(p,v,_){if(p.visible===!1){c(p);return}if(p.isCSS2DObject){es.setFromMatrixPosition(p.matrixWorld),es.applyMatrix4(zh);const m=es.z>=-1&&es.z<=1&&p.layers.test(_.layers)===!0,y=p.element;if(y.style.display=m===!0?"":"none",m===!0){p.onBeforeRender(e,v,_);const M=100*p.center.x,S=100*p.center.y;y.style.transformOrigin=`${M}% ${S}%`;const b=-p.rotation2D,g=es.x*r+r,x=-es.y*o+o;y.style.transform=`translate(${-M}%, ${-S}%) translate(${g}px, ${x}px) rotate(${b}rad)`,y.parentNode!==l&&l.appendChild(y),p.onAfterRender(e,v,_)}const w={distanceToCameraSquared:f(_,p)};a.objects.set(p,w)}for(let m=0,y=p.children.length;m<y;m++)h(p.children[m],v,_)}function f(p,v){return Bh.setFromMatrixPosition(p.matrixWorld),kh.setFromMatrixPosition(v.matrixWorld),Bh.distanceToSquared(kh)}function d(p){const v=[];return p.traverseVisible(function(_){_.isCSS2DObject&&v.push(_)}),v}function u(p){const v=d(p).sort(function(m,y){if(m.renderOrder!==y.renderOrder)return y.renderOrder-m.renderOrder;const w=a.objects.get(m).distanceToCameraSquared,M=a.objects.get(y).distanceToCameraSquared;return w-M}),_=v.length;for(let m=0,y=v.length;m<y;m++)v[m].element.style.zIndex=_-m}}}function dr(n,t){const e=document.createElement("canvas");e.width=n,e.height=t;const i=e.getContext("2d");return i?{c:e,g:i}:null}function fr(n,t){const e=new Ui(n);return e.colorSpace=ze,e.wrapS=t?Mn:nn,e.wrapT=nn,e.anisotropy=4,e}let Is=null;function P2(){if(Is)return Is;const n=dr(512,512);if(!n)return null;const{c:t,g:e}=n;e.fillStyle="#3a332c",e.fillRect(0,0,512,512);for(let i=0;i<140;i++){const s=108+Math.random()*70;e.fillStyle=`rgb(${s},${s-12},${s-26})`;const r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*18,l=8+Math.random()*12;e.beginPath(),e.ellipse(r,o,a,l,Math.random()*Math.PI,0,Math.PI*2),e.fill(),r<24&&(e.beginPath(),e.ellipse(r+512,o,a,l,0,0,Math.PI*2),e.fill()),o<24&&(e.beginPath(),e.ellipse(r,o+512,a,l,0,0,Math.PI*2),e.fill())}return Is=fr(t,!0),Is.wrapT=Mn,Is}const Ad=`
varying vec3 vViewPosition;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float wrap = clamp(dot(geometryNormal, directLight.direction) * 0.45 + 0.55, 0.0, 1.0);
  reflectedLight.directDiffuse += directLight.color * smoothstep(0.02, 0.42, wrap) * BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,Hh=new Map;function Rd(n){const t=Hh.get(n);if(t)return t;const e=dr(128,128),i=new gn;if(e){const{c:s,g:r}=e;r.fillStyle=n==="tile"?"#4a2822":"#3a3836",r.fillRect(0,0,128,128);for(let a=0;a<8;a++)for(let l=0;l<6;l++){const c=a%2*10,h=n==="tile"?120+Math.random()*50:90+Math.random()*40;r.fillStyle=n==="tile"?`rgb(${h+30},${h*.42},${h*.32})`:`rgb(${h},${h-6},${h-10})`,r.fillRect(l*22+c,a*16+2,16,10)}const o=fr(s,!0);o.wrapT=Mn,o.repeat.set(.22,.22),i.map=o}return i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ad)},Hh.set(n,i),i}const Gh=new Map;function L2(n,t){const e=n.canvas.width,i=n.canvas.height,s=t==="stone",r=t==="brick";n.fillStyle=s?"#d9c6a4":r?"#b15a42":"#ead4b0",n.fillRect(0,0,e,i);for(let a=0;a<90;a++)n.fillStyle=`rgba(50,36,24,${.03+Math.random()*.05})`,n.fillRect(Math.random()*e,Math.random()*i,2,2);if(r){n.strokeStyle="rgba(60,28,22,0.35)";for(let a=18;a<i-28;a+=10)n.beginPath(),n.moveTo(0,a),n.lineTo(e,a),n.stroke()}else{n.strokeStyle="rgba(90,74,58,0.28)";for(let a=0;a<70;a+=14)n.strokeRect(4,a+4,e-8,12)}(s?[78,128,176]:[86,140,190]).forEach((a,l)=>{const c=l===0;for(let h=18;h<e-10;h+=36)if(n.fillStyle="#4d6c74",c?(n.beginPath(),n.moveTo(h,a+28),n.lineTo(h,a+8),n.quadraticCurveTo(h+12,a-8,h+24,a+8),n.lineTo(h+24,a+28),n.fill(),n.strokeStyle=s?"#efe4d2":"#c4a48c",n.stroke()):(n.fillRect(h+2,a,16,24),n.fillStyle=r?"#2f4a38":"#6a5344",n.fillRect(h-2,a,5,24),n.fillRect(h+17,a,5,24)),l===1){n.strokeStyle="rgba(30,24,20,0.7)",n.strokeRect(h-4,a+22,30,3);for(let f=0;f<5;f++)n.beginPath(),n.moveTo(h-2+f*6,a+22),n.lineTo(h-2+f*6,a+30),n.stroke()}}),n.fillStyle=s?"#f3ecdf":"#e4d3bc",n.fillRect(0,i-16,e,16),n.fillStyle="rgba(40,30,24,0.25)",n.fillRect(0,i-18,e,2)}function $s(n){const t=Gh.get(n);if(t)return t;const e=dr(128,256),i=new gn;return e?(L2(e.g,n),i.map=fr(e.c,!0)):i.color.set(n==="brick"?11622978:14273462),i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWashPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vWashPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWashPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        float mass = sin(vWashPos.x * 0.035 + vWashPos.z * 0.02) * 0.5 + 0.5;
        diffuseColor.rgb *= mix(0.9, 1.08, mass);`).replace("#include <lights_lambert_pars_fragment>",Ad)},Gh.set(n,i),i}function ma(n){const t=Rd(n),e=t.clone();if(t.map){const i=t.map.clone();i.repeat.set(1,1),i.wrapS=nn,i.wrapT=nn,e.map=i}return e}function D2(n,t){return n==="customs"||t==="bank"||n==="nanyang"||t==="church"?n==="bagong"?"brick":t==="church"?"plaster":"stone":t==="bagong"||t==="station"||n==="electric"||t==="slab"?"brick":"plaster"}function Vh(n,t,e,i,s=0){if(t.length<3||e<3)return;const[r,o]=cn(t),a=$s(i);for(let l=0;l<t.length;l++){const c=t[l],h=t[(l+1)%t.length],f=h[0]-c[0],d=h[1]-c[1],u=Math.hypot(f,d);if(u<3)continue;const p=f/u;let _=-(d/u),m=p;const y=(c[0]+h[0])/2,w=(c[1]+h[1])/2;(y-r)*_+(w-o)*m<0&&(_=-_,m=-m);const M=new sn(u,e),S=M.attributes.uv,b=Math.max(1,u/6.5);for(let x=0;x<S.count;x++)S.setX(x,S.getX(x)*b);S.needsUpdate=!0;const g=new at(M,a);g.position.set(y+_*.95,s+e/2,w+m*.95),g.rotation.y=Math.atan2(_,m),a.side=Te,g.castShadow=!1,g.receiveShadow=!1,n.add(g)}}function I2(n,t,e,i){const s=new Pn(W2(t),{depth:.45,bevelEnabled:!1});s.rotateX(-Math.PI/2);const r=new at(s,Rd(i));r.position.y=e,r.castShadow=!1,r.receiveShadow=!0,n.add(r)}function Cd(n,t){const[e,i]=cn(n),s=[];for(let r=0;r<n.length;r++){const o=n[r],a=n[(r+1)%n.length],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c);if(h<t)continue;const f=l/h,d=c/h;let u=-d,p=f;const v=(o[0]+a[0])/2,_=(o[1]+a[1])/2;(v-e)*u+(_-i)*p<0&&(u=-u,p=-p),s.push({mid:[v,_],outward:[u,p],tangent:[f,d],length:h})}return s}const N2=new Bt(.48,1,.52),U2=new Eo(1.42,.16,5,12,Math.PI),O2=new Bt(.92,.1,2.4),F2=new Bt(.05,.7,2.15),z2=new Bt(.055,.7,.055),B2=new Bt(.22,2.5,1),Wh=new Ae({color:2762274,roughness:.42,metalness:.48}),k2=new Ae({color:1446673,roughness:1}),Xh=new Map;function Pd(n){const t=Xh.get(n);if(t)return t;const e=new Ae({color:n==="brick"?9259580:n==="plaster"?15127218:13944494,roughness:.8,metalness:.04});return Xh.set(n,e),e}function Ld(n,t,e,i){const s=e>13?[.44,.68]:[.58],r=Math.max(2,Math.min(9,Math.round(t.length/5))),o=t.length*.76,a=Math.atan2(t.tangent[0],t.tangent[1]);for(const l of s){const c=Math.min(e*l,e-1.5);for(let h=0;h<r;h++){const f=(h/(r-1)-.5)*o,d=t.mid[0]+t.tangent[0]*f+t.outward[0]*2.15,u=t.mid[1]+t.tangent[1]*f+t.outward[1]*2.15,p=new at(O2,i);p.scale.x=1.65,p.position.set(d,c,u),p.rotation.y=a;const v=new at(F2,Wh);v.position.set(d+t.outward[0]*.7,c+.46,u+t.outward[1]*.7),v.rotation.y=a,n.add(p,v);for(const _ of[-.85,.85]){const m=new at(z2,Wh);m.position.set(d+t.tangent[0]*_+t.outward[0]*.7,c+.46,u+t.tangent[1]*_+t.outward[1]*.7),n.add(m)}}}}function H2(n,t,e,i){if(t.length<3||e<6)return;const s=Pd(i);for(const r of Cd(t,12)){const o=Math.atan2(r.tangent[0],r.tangent[1]),a=Math.atan2(r.outward[0],r.outward[1]),l=new at(B2,k2);l.scale.z=r.length*.84,l.position.set(r.mid[0]+r.outward[0]*1.02,1.42,r.mid[1]+r.outward[1]*1.02),l.rotation.y=o,n.add(l);const c=Math.max(3,Math.min(12,Math.round(r.length/4))),h=r.length*.86,f=h/c;for(let d=0;d<=c;d++){const u=-h/2+d*f,p=new at(N2,s);p.scale.y=2.85,p.position.set(r.mid[0]+r.tangent[0]*u+r.outward[0]*1.65,1.42,r.mid[1]+r.tangent[1]*u+r.outward[1]*1.65),n.add(p)}for(let d=0;d<c;d++){const u=-h/2+(d+.5)*f,p=new at(U2,s);p.position.set(r.mid[0]+r.tangent[0]*u+r.outward[0]*1.65,2.85,r.mid[1]+r.tangent[1]*u+r.outward[1]*1.65),p.rotation.y=a,n.add(p)}Ld(n,r,e,s)}}function G2(n,t,e,i){if(t.length<3||e<6)return;const s=Pd(i);for(const r of Cd(t,10))Ld(n,r,e,s)}const qh=new Map;function V2(n){const t=qh.get(n);if(t)return t;const e=dr(96,192);if(!e)return null;const{c:i,g:s}=e;s.clearRect(0,0,96,192);const r=n===1?"#6e3c38":n===2?"#3e4a44":"#2c3138";s.fillStyle="#1a1c20",s.beginPath(),s.ellipse(48,34,13,8,0,0,Math.PI*2),s.fill(),s.fillStyle=r,s.beginPath(),s.moveTo(28,78),s.quadraticCurveTo(22,130,30,168),s.lineTo(44,168),s.lineTo(48,112),s.lineTo(52,168),s.lineTo(66,168),s.quadraticCurveTo(74,130,68,78),s.quadraticCurveTo(48,64,28,78),s.fill(),s.fillStyle="#14161a",s.fillRect(40,168,8,18),s.fillRect(52,168,8,18),n===2&&(s.strokeStyle="#1c1a18",s.lineWidth=3,s.beginPath(),s.arc(70,28,22,Math.PI*.15,Math.PI*1.05),s.stroke(),s.fillStyle="#1c1a18",s.fillRect(48,28,2,46));const o=fr(i,!1);return qh.set(n,o),o}let jr=null;function Dd(){if(jr)return jr;const n=dr(128,160);if(!n)return null;const{c:t,g:e}=n;e.clearRect(0,0,128,160),e.fillStyle="#5c4332",e.fillRect(60,96,8,58);const i=[[64,78,38,"#6d8a48"],[42,88,28,"#5e7a40"],[86,90,26,"#7c9454"],[64,58,30,"#87a15c"],[50,70,22,"#4f6a38"],[78,66,20,"#93aa68"]];for(const[s,r,o,a]of i)e.fillStyle=a,e.beginPath(),e.ellipse(s,r,o,o*.72,.2,0,Math.PI*2),e.fill();return jr=fr(t,!1),jr}function W2(n){const t=new ln;return n.forEach(([e,i],s)=>{const r=-i;s===0?t.moveTo(e,r):t.lineTo(e,r)}),t}function ns(n,t){const e=P2(),i=new Ae({color:t,map:e??null,roughness:.96,metalness:0});return e&&(e.wrapS=Mn,e.wrapT=Mn,i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("void main() {",`varying vec2 vWorldXZ;
void main() {`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vec2(position.x, position.z) * ${n.toFixed(4)};
vWorldXZ = vec2(position.x, position.z);`),s.fragmentShader=s.fragmentShader.replace("void main() {",`varying vec2 vWorldXZ;
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
          float wash = sin(vWorldXZ.x * 0.065 + vWorldXZ.y * 0.02) * cos(vWorldXZ.y * 0.048);
          diffuseColor.rgb *= mix(0.74, 1.06, wash * 0.5 + 0.5);`)}),i}function fn(n,t=.88){return new Ae({color:n,roughness:t,metalness:.02})}function Id(n,t,e,i,s,r){const o=s-e,a=r-i,l=o*o+a*a||1;let c=((n-e)*o+(t-i)*a)/l;return c=Math.max(0,Math.min(1,c)),Math.hypot(n-(e+c*o),t-(i+c*a))}function ro(n,t){const e=Se.riverNormal,i=Se.quay;let s=1/0,r=0;for(let o=0;o<i.length-1;o++){const a=i[o][0],l=i[o][1],c=i[o+1][0],h=i[o+1][1],f=Id(n,t,a,l,c,h);if(f<s){s=f;const d=c-a,u=h-l,p=d*d+u*u||1;let v=((n-a)*d+(t-l)*u)/p;v=Math.max(0,Math.min(1,v));const _=a+v*d,m=l+v*u;r=(n-_)*e[0]+(t-m)*e[1]}}return{side:r,dist:s}}function is(n,t,e){const i=[];for(const r of n)for(let o=0;o<r.length-1;o++){const a=r[o][0],l=r[o][1],c=r[o+1][0],h=r[o+1][1],f=c-a,d=h-l,u=Math.hypot(f,d);if(u<.5)continue;const p=f/u,v=d/u,_=Math.min(t*.9,u*.25),m=a-p*_,y=l-v*_,w=c+p*_,M=h+v*_,S=-v*t,b=p*t;i.push(m+S,e,y+b,m-S,e,y-b,w+S,e,M+b,m-S,e,y-b,w-S,e,M-b,w+S,e,M+b)}const s=new Ee;return s.setAttribute("position",new Xt(i,3)),s.computeVertexNormals(),s}function X2(n){const t=Se.streets.filter(o=>o.name===n);let e=null,i=0;for(const o of t){let a=0;for(let l=0;l<o.points.length-1;l++)a+=Math.hypot(o.points[l+1][0]-o.points[l][0],o.points[l+1][1]-o.points[l][1]);a>i&&(i=a,e=o.points)}if(!e||e.length<2)return null;const s=i*.5;let r=0;for(let o=0;o<e.length-1;o++){const a=Math.hypot(e[o+1][0]-e[o][0],e[o+1][1]-e[o][1]);if(r+a>=s){const l=(s-r)/(a||1);return[e[o][0]+(e[o+1][0]-e[o][0])*l,e[o][1]+(e[o+1][1]-e[o][1])*l]}r+=a}return e[Math.floor(e.length/2)]}function ss(n){const t=Math.sin(n*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function q2(n){const t=lr.flatMap(g=>g.parts.map(x=>{const A=Se.footprints[x].ring,R=cn(A);return{x:R[0],z:R[1],r:Fx(A)+16}})),e=Se.streets.flatMap(g=>{const x=[];for(let A=0;A<g.points.length-1;A++)x.push({ax:g.points[A][0],az:g.points[A][1],bx:g.points[A+1][0],bz:g.points[A+1][1],name:g.name});return x}),i=[];let s=0;const r=48;for(const g of Se.streets){const x=g.points;let A=r*.4;for(let R=0;R<x.length-1;R++){const L=x[R][0],U=x[R][1],H=x[R+1][0],D=x[R+1][1],z=H-L,V=D-U,P=Math.hypot(z,V);if(P<2)continue;const k=z/P,I=V/P,W=-I,F=k;let Z=P,ot=0;for(;A<=Z&&i.length<360;){const X=ot+A,nt=L+k*X,lt=U+I*X,Mt=g.name==="沿江大道"?[ro(nt+W*24,lt+F*24).side<ro(nt-W*24,lt-F*24).side?1:-1]:[1,-1];for(const rt of Mt){if(s+=1,ss(s)>.7)continue;const Tt=(g.rank===1?18:13)+ss(s+3)*4,Kt=nt+W*Tt*rt,Pt=lt+F*Tt*rt;if(ro(Kt,Pt).side>4||t.some(ct=>Math.hypot(Kt-ct.x,Pt-ct.z)<ct.r)||e.some(ct=>ct.name!==g.name&&Id(Kt,Pt,ct.ax,ct.az,ct.bx,ct.bz)<8))continue;const qt=ss(s+9);let it=8+qt*6;g.name==="江汉路"&&(it=11+qt*5),(g.name==="黎黄陂路"||g.name==="洞庭街")&&(it=7.5+qt*4),i.push({x:Kt,z:Pt,rot:Math.atan2(k,I),h:it,along:14+ss(s+5)*8,deep:9+ss(s+7)*4,kind:Math.floor(ss(s+11)*3)})}Z-=A,ot+=A,A=r}A-=Z,A<4&&(A=r*.55)}}const o=[$s("plaster"),$s("stone"),$s("brick")],a=new Bt(1,1,1),l=o.map(g=>new be(a,g,i.length||1)),c=[ma("tile"),ma("slate"),ma("tile")],h=c.map(g=>new be(a,g,i.length||1)),f=[0,0,0],d=[0,0,0],u=new xe;i.forEach(g=>{u.position.set(g.x,g.h/2+.14,g.z),u.rotation.set(0,g.rot,0),u.scale.set(g.deep,g.h,g.along),u.updateMatrix(),l[g.kind].setMatrixAt(f[g.kind],u.matrix),f[g.kind]+=1,u.position.set(g.x,g.h+.22,g.z),u.scale.set(g.deep*1.35,.42,g.along*1.35),u.updateMatrix(),h[g.kind].setMatrixAt(d[g.kind],u.matrix),d[g.kind]+=1}),l.forEach((g,x)=>{g.count=f[x],g.instanceMatrix.needsUpdate=!0,g.castShadow=!1,g.receiveShadow=!1,f[x]>0&&n.add(g)}),h.forEach((g,x)=>{g.count=d[x],g.instanceMatrix.needsUpdate=!0,g.castShadow=!1,g.receiveShadow=!1,d[x]>0&&n.add(g)});const p=new Ei(.5,1,4);p.rotateY(Math.PI/4),p.translate(0,.5,0);const v=c.map(g=>new be(p,g,i.length||1)),_=new be(new Bt(.7,1,.7),fn(6963254,.86),i.length||1),m=new be(new Bt(.5,1,.5),fn(14996150,.84),i.length*8||1),y=new be(new Bt(.7,.28,1),fn(14996150,.84),i.length||1),w=new be(new Bt(.2,2.4,1),fn(1709587,1),i.length||1),M=new be(new Bt(1.05,.1,1),fn(14273460,.8),i.length||1),S=new be(new Bt(.06,.62,1),new Ae({color:2762274,roughness:.4,metalness:.5}),i.length||1);let b=0;i.forEach((g,x)=>{const A=Math.max(4.4,Math.min(8.8,g.h*.62));u.position.set(g.x,g.h+.35,g.z),u.rotation.set(0,g.rot,0),u.scale.set(g.deep*1.32,A,g.along*1.32),u.updateMatrix(),v[g.kind].setMatrixAt(x,u.matrix);const R=x%2===0?1:-1;u.position.set(g.x+Math.cos(g.rot)*g.deep*.28*R,g.h+A*.72,g.z-Math.sin(g.rot)*g.deep*.28*R),u.rotation.set(0,0,0),u.scale.set(1,2.3,1),u.updateMatrix(),_.setMatrixAt(x,u.matrix);const L=Math.sin(g.rot),U=Math.cos(g.rot);let H=Math.cos(g.rot),D=-Math.sin(g.rot);H*-.62+D*.78<0&&(H=-H,D=-D);const z=g.deep*.5+.85,V=g.deep*.5+.28;u.position.set(g.x+H*V,2.15,g.z+D*V),u.rotation.set(0,g.rot,0),u.scale.set(1,1.75,g.along*.82),u.updateMatrix(),w.setMatrixAt(x,u.matrix),u.position.set(g.x+H*z,4.25,g.z+D*z),u.scale.set(1,1,g.along*.86),u.updateMatrix(),y.setMatrixAt(x,u.matrix);const P=Math.min(g.h*.56,g.h-1.3);u.position.set(g.x+H*(g.deep*.5+.45),P,g.z+D*(g.deep*.5+.45)),u.scale.set(1,1,g.along*.7),u.updateMatrix(),M.setMatrixAt(x,u.matrix),u.position.set(g.x+H*(g.deep*.5+.95),P+.38,g.z+D*(g.deep*.5+.95)),u.scale.set(1,1,g.along*.66),u.updateMatrix(),S.setMatrixAt(x,u.matrix);const k=Math.max(3,Math.min(7,Math.round(g.along/3.8))),I=g.along*.82;for(let W=0;W<=k;W++){const F=-I/2+W/k*I;u.position.set(g.x+L*F+H*z,2.05,g.z+U*F+D*z),u.rotation.set(0,0,0),u.scale.set(1,4.1,1),u.updateMatrix(),m.setMatrixAt(b,u.matrix),b+=1}});for(const g of v)g.count=i.length,g.instanceMatrix.needsUpdate=!0,g.castShadow=!1,i.length&&n.add(g);for(const g of[_,w,y,M,S])g.count=i.length,g.instanceMatrix.needsUpdate=!0,g.castShadow=!1,i.length&&n.add(g);m.count=b,m.instanceMatrix.needsUpdate=!0,m.castShadow=!1,b&&n.add(m)}function Y2(n){const t=new sn(1.6,2.05),e=Dd(),i=new Ae({map:e,color:16777215,roughness:.95,transparent:!0,alphaTest:.35,side:Te}),s=[],r=Se.quay,o=Se.riverNormal;let a=0;for(let f=1;f<r.length;f++){const d=Math.hypot(r[f][0]-r[f-1][0],r[f][1]-r[f-1][1]);if(a+=d,a<48)continue;a=0;const u=r[f][0]-o[0]*24,p=r[f][1]-o[1]*24;if(s.push({x:u,z:p,s:3.2+f%3*.7}),s.length>70)break}const l=new be(t,i,Math.max(s.length,1)),c=new be(t,i,Math.max(s.length,1)),h=new xe;s.forEach((f,d)=>{h.position.set(f.x,f.s*1.15,f.z),h.rotation.set(0,.4,0),h.scale.set(f.s*1.7,f.s*1.7,1),h.updateMatrix(),l.setMatrixAt(d,h.matrix),h.rotation.set(0,.4+Math.PI/2,0),h.updateMatrix(),c.setMatrixAt(d,h.matrix)}),l.count=s.length,c.count=s.length,l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,l.castShadow=!1,c.castShadow=!1,s.length&&n.add(l,c)}function j2(n,t){const e=["沿江大道","江汉路","黎黄陂路","鄱阳街","洞庭街","中山大道"],i=Se.riverNormal;for(const o of e){const a=X2(o);if(!a)continue;let l=a[0],c=a[1];o==="沿江大道"&&(l-=i[0]*26,c-=i[1]*26);const h=document.createElement("div");h.className="street-name",h.textContent=o;const f=new gl(h);f.position.set(l,3,c),n.add(f),t.push(f)}const s=document.createElement("div");s.className="north-mark",s.textContent="北";const r=new gl(s);r.position.set(-560,6,40),n.add(r)}function $2(n){const t=Se.riverNormal,e=Se.quay,i=new xe,s=new be(new Bt(1,1,1),fn(12036760,.9),Math.max(e.length-1,1));let r=0;for(let x=0;x<e.length-1;x++){const A=e[x][0],R=e[x][1],L=e[x+1][0],U=e[x+1][1],H=L-A,D=U-R,z=Math.hypot(H,D);z<1.5||(i.position.set((A+L)/2-t[0]*.8,1.15,(R+U)/2-t[1]*.8),i.rotation.set(0,Math.atan2(-(D/z),H/z),0),i.scale.set(z,2.35,1.45),i.updateMatrix(),s.setMatrixAt(r,i.matrix),r+=1)}s.count=r,s.instanceMatrix.needsUpdate=!0,s.castShadow=!1,s.receiveShadow=!0,n.add(s);const o=[];let a=0;for(let x=1;x<e.length;x++){const A=Math.hypot(e[x][0]-e[x-1][0],e[x][1]-e[x-1][1]);a+=A,!(a<52)&&(a=0,o.push({x:e[x][0]-t[0]*7,z:e[x][1]-t[1]*7}))}const l=new be(new Ie(.1,.14,1,6),fn(3945516,.55),Math.max(o.length,1)),c=new be(new Bt(.46,.62,.46),new Ae({color:16770748,emissive:new Gt(16763274),emissiveIntensity:.7,roughness:.4}),Math.max(o.length,1)),h=new be(new Ei(.34,.28,5),fn(3945516,.55),Math.max(o.length,1));o.forEach((x,A)=>{i.position.set(x.x,2.3,x.z),i.rotation.set(0,0,0),i.scale.set(1,4.6,1),i.updateMatrix(),l.setMatrixAt(A,i.matrix),i.position.set(x.x,4.85,x.z),i.scale.set(1,1,1),i.updateMatrix(),c.setMatrixAt(A,i.matrix),i.position.set(x.x,5.28,x.z),i.updateMatrix(),h.setMatrixAt(A,i.matrix)}),l.count=o.length,c.count=o.length,h.count=o.length,l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,l.castShadow=!1,c.castShadow=!1,h.castShadow=!1,o.length&&n.add(l,c,h);const f=fn(8011316,.62),d=fn(15985372,.7),u=[6,16,27,38].filter(x=>x<e.length-1);for(const x of u){const A=e[x][0],R=e[x][1],L=e[x+1][0],U=e[x+1][1],H=Math.hypot(L-A,U-R)||1,D=Math.atan2(-(U-R)/H,(L-A)/H),z=70+x%3*36,V=new at(new Bt(18,1.5,4.4),f);V.position.set(A+t[0]*z,.85,R+t[1]*z),V.rotation.y=D;const P=new at(new Bt(5.2,2.1,3.3),d);P.position.set(-2.2,1.55,0),V.add(P),n.add(V)}const p=new sn(1.5,1.9),v=new Ie(.12,.16,1,5),_=Dd(),m=new Ae({map:_,color:16777215,roughness:.95,transparent:!0,alphaTest:.35,side:Te}),y=fn(6046514,.9),w=[];let M=0;for(const x of Se.streets){if(x.rank!==1||w.length>72)continue;const A=x.points;let R=28;for(let L=0;L<A.length-1&&w.length<72;L++){const U=A[L][0],H=A[L][1],D=A[L+1][0],z=A[L+1][1],V=D-U,P=z-H,k=Math.hypot(V,P);if(k<2)continue;const I=V/k,W=P/k;let F=k,Z=0;for(;R<=F&&w.length<72;){M+=1;const ot=Z+R,X=U+I*ot,nt=H+W*ot,lt=-W,Mt=I,rt=M%2===0?1:-1,Tt=X+lt*7.5*rt,Kt=nt+Mt*7.5*rt;ro(Tt,Kt).side<2&&w.push({x:Tt,z:Kt,s:2.4+M%3*.45}),F-=R,Z+=R,R=34}R-=F,R<6&&(R=30)}}const S=new be(p,m,Math.max(w.length,1)),b=new be(p,m,Math.max(w.length,1)),g=new be(v,y,Math.max(w.length,1));w.forEach((x,A)=>{i.position.set(x.x,x.s*1.15,x.z),i.rotation.set(0,.3,0),i.scale.set(x.s*1.6,x.s*1.6,1),i.updateMatrix(),S.setMatrixAt(A,i.matrix),i.rotation.set(0,.3+Math.PI/2,0),i.updateMatrix(),b.setMatrixAt(A,i.matrix),i.position.set(x.x,1.05,x.z),i.rotation.set(0,0,0),i.scale.set(1,2.1,1),i.updateMatrix(),g.setMatrixAt(A,i.matrix)}),S.count=w.length,b.count=w.length,g.count=w.length,S.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,S.castShadow=!1,b.castShadow=!1,g.castShadow=!1,w.length&&n.add(S,b,g),Z2(n)}function Z2(n){const t=new sn(.78,1.86),e=[0,1,2].map(h=>{const f=V2(h);return new be(t,new Ae({map:f,color:16777215,roughness:.9,transparent:!0,alphaTest:.4,side:Te}),40)}),i=[0,0,0],s=new xe,r=Se.riverNormal,o=Se.quay;let a=12,l=0;for(let h=1;h<o.length;h++){const f=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1]);if(a+=f,a<32)continue;a=0,l+=1;const d=l%3;if(i[d]>=40)continue;const u=o[h][0]-r[0]*(8+l%4*1.6),p=o[h][1]-r[1]*(8+l%4*1.6);s.position.set(u,.95,p),s.rotation.set(0,l%5*.35,0),s.scale.set(1,1,1),s.updateMatrix(),e[d].setMatrixAt(i[d],s.matrix),i[d]+=1}const c=[[-178,634,.6],[-186,642,1.4],[-170,626,2.1],[-192,630,.3],[-174,622,1.8]];for(const[h,f,d]of c){const u=i[0]<=i[1]&&i[0]<=i[2]?0:i[1]<=i[2]?1:2;i[u]>=40||(s.position.set(h,.95,f),s.rotation.set(0,d,0),s.scale.set(1,1,1),s.updateMatrix(),e[u].setMatrixAt(i[u],s.matrix),i[u]+=1)}e.forEach((h,f)=>{h.count=i[f],h.instanceMatrix.needsUpdate=!0,h.castShadow=!1,i[f]&&n.add(h)})}function K2(n){const t=new De;n.add(t);const e=Se.quay;let i=Se.clip.minX+28,s=e[e.length-1][1];for(const k of Object.values(Se.footprints))for(const[I,W]of k.ring)i=Math.min(i,I-36),s=Math.min(s,W-48);const r=i,o=e[e.length-1],a=[[r,e[0][1]],...e];s<o[1]-8&&a.push([o[0],s]),a.push([r,Math.min(o[1],s)]);const l=new at(ae(a,.6),ns(.045,16777215));l.position.y=-.55,l.receiveShadow=!0,l.castShadow=!1,t.add(l);const c=new at(new Ie(2100,2160,16,80),fn(6047288,.94));c.position.set(-180,-8.6,-80),c.receiveShadow=!0,t.add(c);const h=Se.streets.filter(k=>k.rank===1).map(k=>k.points),f=Se.streets.filter(k=>k.rank!==1).map(k=>k.points),d=new at(is(h,12.6,.045),ns(.055,13351066)),u=new at(is(f,7.4,.04),ns(.055,13351066)),p=new at(is(h,8.4,.12),ns(.05,3813932)),v=new at(is(f,4.6,.1),ns(.05,4866102));t.add(d,u),p.receiveShadow=!0,v.receiveShadow=!0,t.add(p,v);const _=Se.riverNormal,m=e.map(([k,I])=>[k+_[0]*14,I+_[1]*14]),y=new at(is([m],11,.07),ns(.06,14206116));y.receiveShadow=!0,t.add(y);const w=new at(is([e],1.5,.12),fn(6971220,.88));w.receiveShadow=!0,t.add(w),Y2(t);const M=[],S=[];let b=0;for(let k=0;k<e.length;k++){k>0&&(b+=Math.hypot(e[k][0]-e[k-1][0],e[k][1]-e[k-1][1]));const I=e[k][0],W=e[k][1];M.push(I+_[0]*8,.05,W+_[1]*8),M.push(I+_[0]*560,.05,W+_[1]*560),S.push(b,0,b,1)}const g=[];for(let k=0;k<e.length-1;k++){const I=k*2;g.push(I,I+2,I+1,I+1,I+2,I+3)}const x=new Ee;x.setAttribute("position",new Xt(M,3)),x.setAttribute("uv",new Xt(S,2)),x.setIndex(g);const A=new ri({toneMapped:!1,side:Te,uniforms:{},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      void main() {
        float side = smoothstep(0.0, 1.0, vUv.y);
        float ripple = sin(vUv.x * 0.012 + vUv.y * 5.0) * 0.5 + 0.5;
        vec3 bank = vec3(0.45, 0.58, 0.56);
        vec3 deep = vec3(0.20, 0.38, 0.48);
        vec3 col = mix(bank, deep, smoothstep(0.0, 0.62, side));
        float sheen = smoothstep(0.35, 0.0, abs(vUv.y - 0.22)) * (0.55 + 0.45 * ripple);
        col += vec3(0.28, 0.24, 0.16) * sheen * 0.45;
        col += vec3(0.06, 0.08, 0.07) * ripple * (1.0 - side);
        vec3 haze = vec3(0.72, 0.74, 0.70);
        col = mix(col, haze, smoothstep(0.55, 1.0, side));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),R=new at(x,A);R.receiveShadow=!1,t.add(R),q2(t),$2(t);const L=[];j2(n,L);const U=new ju(14018292,12095600,.42);n.add(U);const H=new Ys(16770756,1.9);H.position.set(-980,260,820),H.target.position.set(-60,0,80),H.castShadow=!0,H.shadow.mapSize.set(1024,1024);const D=H.shadow.camera;D.left=-1800,D.right=1400,D.top=1600,D.bottom=-1700,D.near=50,D.far=3200,H.shadow.bias=-2e-4,H.shadow.normalBias=.12,n.add(H,H.target);const z=new Ys(12964576,.22);z.position.set(640,220,-360),n.add(z);const V=new Ys(15786700,.35);V.position.set(260,140,980),n.add(V);const P=new xm(16769724,0,160,.62,.75,1.1);return P.position.set(0,40,0),P.target.position.set(0,0,0),n.add(P,P.target),{spot:P,streetLabels:L}}const Yh=new Bt(1,1,1),jh=new Map;function $h(n){let t=jh.get(n);return t||(t=new Ae({color:n,roughness:.42,metalness:.06,emissive:new Gt(n),emissiveIntensity:.12}),jh.set(n,t)),t}function J2(n,t,e,i,s,r){const o=e-n,a=i-t,l=Math.hypot(o,a)||1,c=o/l,h=a/l;let f=-h,d=c;const u=(n+e)/2,p=(t+i)/2;return(u-s)*f+(p-r)*d<0&&(f=-f,d=-d),{tx:c,tz:h,ox:f,oz:d,len:l,mx:u,mz:p}}function Zh(n,t){return Math.atan2(-t,n)}function Q2(n,t,e){const i=e.floorPitch??3.15,s=e.windowH??1.38,r=e.windowW??1.02,o=e.margin,a=e.gap,l=e.outward??.2,c=e.color??2371640,h=[];for(let y=e.baseY;y+s*.45<e.topY;y+=i)h.push(y);if(!h.length||t.length<3)return;const[f,d]=cn(t),u=e.door?kl(t,Se.riverNormal):null,p=new xe,v=[];for(let y=0;y<t.length;y++){const w=t[y],M=t[(y+1)%t.length],S=J2(w[0],w[1],M[0],M[1],f,d);if(S.len<o*2+r)continue;const b=S.len-o*2,g=Math.max(1,Math.round(b/a)),x=b/g,A=u!=null&&Math.hypot(S.mx-u.mid[0],S.mz-u.mid[1])<1.2;for(let R=0;R<g;R++){const L=o+x*(R+.5),U=Math.abs(L-S.len/2)<r*.9;for(let H=0;H<h.length;H++){if(A&&H===0&&U)continue;const D=w[0]+S.tx*L+S.ox*l,z=w[1]+S.tz*L+S.oz*l;p.position.set(D,h[H]+s/2,z),p.rotation.set(0,Zh(S.tx,S.tz),0),p.scale.set(r,s,.22),p.updateMatrix(),v.push(p.matrix.clone())}}}if(!v.length)return;const _=new be(Yh,$h(c),v.length);if(v.forEach((y,w)=>_.setMatrixAt(w,y)),_.instanceMatrix.needsUpdate=!0,_.castShadow=!1,_.receiveShadow=!1,n.add(_),!u)return;const m=new at(Yh,$h(4862504));m.position.set(u.mid[0]+u.outward[0]*(l+.02),1.35,u.mid[1]+u.outward[1]*(l+.02)),m.rotation.y=Zh(u.tangent[0],u.tangent[1]),m.scale.set(1.55,2.55,.26),m.castShadow=!1,n.add(m)}function Ns(n,t){const e=[];for(let i=0;i<8;i++){const s=i/8*Math.PI*2-Math.PI/8;e.push([n[0]+Math.cos(s)*t,n[1]+Math.sin(s)*t])}return e}function Ht(n,t=.78,e=.03){return new Ae({color:n,roughness:t,metalness:e,emissive:new Gt(0),emissiveIntensity:0})}let Us=null;function _l(){if(Us)return Us;const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");if(!t)throw new Error("无法绘制钟面");t.clearRect(0,0,128,128),t.fillStyle="#efe6d6",t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.fill(),t.strokeStyle="#2c261f",t.lineWidth=7,t.stroke(),t.lineWidth=2;for(let e=0;e<12;e++){const i=e/12*Math.PI*2,s=e%3===0?42:48;t.beginPath(),t.moveTo(64+Math.sin(i)*s,64-Math.cos(i)*s),t.lineTo(64+Math.sin(i)*52,64-Math.cos(i)*52),t.stroke()}return t.lineCap="round",t.lineWidth=4,t.beginPath(),t.moveTo(64,64),t.lineTo(80,38),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(64,64),t.lineTo(58,30),t.stroke(),Us=new Ui(n),Us.colorSpace=ze,Us}function jn(n,t,e,i,s=.38,r=.7){n.add(he(ae(Jn(t,s),r),i,e))}function $n(n,t,e,i){n.add(he(ae(Jn(t,.22),e),i,0))}function Kh(n,t,e,i,s=.4,r=1.35){const o=kl(t,Se.riverNormal);if(!o||o.length<8)return;const a=Math.max(4,Math.min(10,Math.round(o.length/4.4))),l=o.length*.76,c=1.8,h=Math.max(6,e-c-.9),f=new Ie(s,s*1.05,h,8);for(let d=0;d<a;d++){const p=((d+.5)/a-.5)*l,v=o.mid[0]+o.tangent[0]*p+o.outward[0]*r,_=o.mid[1]+o.tangent[1]*p+o.outward[1]*r,m=new at(f,i);m.position.set(v,c+h/2,_),m.castShadow=!0,m.receiveShadow=!0,n.add(m)}}function ty(n,t,e){const[i,s]=cn(t),r=$s("stone"),o=10.2,a=new at(new Bt(7.4,o,7.4),r);a.position.set(i,e+o/2,s),a.castShadow=!0,a.receiveShadow=!0,n.add(a);const l=3.5,c=e+o+l/2,h=new at(new Bt(8.5,l,8.5),r);h.position.set(i,c,s),h.castShadow=!0,n.add(h);const f=new Ae({map:_l(),roughness:.55,metalness:.02,emissive:new Gt(0),emissiveIntensity:0}),d=new gs(1.22,28),u=[[1,0],[-1,0],[0,1],[0,-1]],p=new So(1.28,1.62,28),v=Ht(9076852,.4,.22);for(const[x,A]of u){const R=new at(d,f);R.position.set(i+x*4.32,c,s+A*4.32),R.lookAt(i+x*12,c,s+A*12);const L=new at(p,v);L.position.set(i+x*4.2,c,s+A*4.2),L.lookAt(i+x*12,c,s+A*12),n.add(L,R)}const _=e+o+l,m=new at(new Bt(5.1,2.5,5.1),Ht(2762271,.92,0));m.position.set(i,_+1.7,s),m.castShadow=!1,n.add(m);const y=new Bt(.62,3.5,.62);for(const x of[-1,1])for(const A of[-1,1]){const R=new at(y,r);R.position.set(i+x*2.7,_+1.75,s+A*2.7),R.castShadow=!0,n.add(R)}const w=new at(new Bt(7.6,.55,7.6),r);w.position.set(i,_+3.7,s),w.castShadow=!0,n.add(w);const M=3.15,S=Math.PI*.46,b=new at(new Bi(M,24,14,0,Math.PI*2,0,S),Ht(15196372,.42,.08));b.position.set(i,_+3.95-Math.cos(S)*M,s),b.castShadow=!0,n.add(b);const g=new at(new Ie(.05,.08,5.6,6),Ht(12959668,.4,.35));g.position.set(i,_+3.95+M*.72,s),n.add(g),n.userData.crownY=g.position.y+2.8}function ey(n,t,e){const[i,s]=cn(t),r=Ht(6193014,.48,.22),o=new at(new Ei(8.4,3.5,8),r);o.position.set(i,e+1.55,s),o.castShadow=!0,n.add(o);const a=new at(new Ie(2.15,2.35,2.7,10),Ht(15854303,.7,.02));a.position.set(i,e+3.5+1.15,s),a.castShadow=!0,n.add(a);const l=new Bt(.48,1.35,.18),c=Ht(2373680,.4,.02);for(let S=0;S<8;S++){const b=S/8*Math.PI*2,g=new at(l,c);g.position.set(i+Math.cos(b)*2.28,a.position.y,s+Math.sin(b)*2.28),g.lookAt(i,a.position.y,s),n.add(g)}const h=Ht(13017438,.32,.58),f=[],d=4.3,u=2.05;for(let S=0;S<=22;S++){const b=S/22;let g;if(b<.14)g=u*(.28+b/.14*.22);else{const x=(b-.14)/.86;g=u*Math.sin(Math.pow(x,.55)*Math.PI)*(1-x*.05)}f.push(new tt(Math.max(g,.05),b*d))}const p=new at(new Ss(f,18),h),v=e+3.5+2.5;p.position.set(i,v,s),p.castShadow=!0,n.add(p);const _=new De,m=h,y=new at(new Bt(.12,2.15,.12),m),w=new at(new Bt(1.2,.12,.12),m);w.position.y=.38;const M=new at(new Bt(.62,.1,.12),m);M.position.y=-.32,M.rotation.z=.5,_.add(y,w,M),_.position.set(i,v+d+.85,s),n.add(_),n.userData.crownY=_.position.y+1.2}function Jh(n,t,e){const i=n/2,s=t/2,r=new Ee;return r.setAttribute("position",new Xt([-i,0,-s,i,0,-s,0,e,0,i,0,-s,i,0,s,0,e,0,i,0,s,-i,0,s,0,e,0,-i,0,s,-i,0,-s,0,e,0],3)),r.computeVertexNormals(),r}function Qh(n,t,e,i){const s=new Bt(.9,1.15,.72);for(let r=0;r<t.length;r++){const o=t[r],a=t[(r+1)%t.length],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c);if(h<1.2)continue;const f=Math.max(1,Math.round(h/2.15)),d=l/h,u=c/h;let p=-u,v=d;const _=cn(t),m=(o[0]+a[0])/2,y=(o[1]+a[1])/2;(m-_[0])*p+(y-_[1])*v<0&&(p=-p,v=-v);for(let w=0;w<f;w++){const M=(w+.5)/f,S=o[0]+l*M+p*.15,b=o[1]+c*M+v*.15,g=new at(s,i);g.position.set(S,e+.55,b),g.rotation.y=Math.atan2(d,u),g.castShadow=!0,n.add(g)}}}function ny(n,t){for(const e of n.parts){const i=Se.footprints[e].ring;if(n.kind==="customs"){const r=Ht(14275526,.72,.04),o=Ht(11906722,.84,.02),a=Ht(15196371,.55,.05);t.add(he(ae(i,n.crown),r)),$n(t,i,2.5,o),jn(t,i,n.crown-.55,a,1.2,.9),ty(t,i,n.crown)}else if(n.id==="hsbc"){const r=Ht(15130318,.66,.05),o=Ht(11774104,.9,.02),a=Ht(15787992,.48,.06);t.add(he(ae(i,n.crown),r));for(let c=0;c<5;c++)t.add(he(ae(Jn(i,.32),.42),o,.35+c*1.05));jn(t,i,n.crown-.85,a,.85,1.15),Kh(t,i,n.crown,a,.72,2.15);const l=kl(i,Se.riverNormal);if(l){const c=new at(new Bt(l.length*.8,.9,1.25),a);c.position.set(l.mid[0]+l.outward[0]*2.15,n.crown-1.2,l.mid[1]+l.outward[1]*2.15),c.rotation.y=Math.atan2(-l.tangent[1],l.tangent[0]),c.castShadow=!0,t.add(c);const h=new at(Jh(l.length*.42,2.4,2.3),a);h.position.set(c.position.x,n.crown-.7,c.position.z),h.rotation.y=c.rotation.y,h.castShadow=!0,t.add(h)}t.userData.crownY=Math.max(t.userData.crownY??0,n.crown+2.4)}else if(n.kind==="bank"){const r=Ht(13814720,.7,.04),o=Ht(12038566,.82,.02),a=Ht(15064786,.52,.05);t.add(he(ae(i,n.crown),r)),$n(t,i,1.8,o),jn(t,i,n.crown-.45,a,.32,.62),Kh(t,i,n.crown,a,.38),t.userData.crownY=Math.max(t.userData.crownY??0,n.crown+1)}else if(n.id==="nanyang"){const r=Ht(14997702,.68,.04),o=Ht(12037020,.84,.02);t.add(he(ae(i,n.crown),r)),$n(t,i,2.8,o),jn(t,i,n.crown-.7,Ht(15985887,.5,.05),.55,.95),t.add(he(ae(Zn(i,.34),3.6),Ht(14274496,.7),n.crown-.1)),t.userData.crownY=n.crown+3.8}else if(n.id==="deming"){const r=Ht(15852232,.72,.03),o=Ht(7224628,.74,.03);t.add(he(ae(i,n.crown),r)),$n(t,i,1.6,Ht(12891290,.82)),jn(t,i,n.crown-.45,Ht(16249060,.5),.35,.7),t.add(he(ae(Zn(i,.08),2.4),o,n.crown-.15)),t.userData.crownY=n.crown+2.5}else if(n.kind==="slab"){const r=Ht(9065286,.84,.02),o=Ht(14143683,.74,.03);t.add(he(ae(i,n.crown),r)),$n(t,i,3.4,o),jn(t,i,n.crown-.4,o,.28,.7),t.add(he(ae(Zn(i,.18),1.6),Ht(6045752,.78),n.crown-.1)),t.userData.crownY=n.crown+1.8}else if(n.kind==="church"){const r=Ht(15985887,.68,.02),o=Ht(13157048,.8,.02);t.add(he(ae(i,n.crown),r)),$n(t,i,1.15,o),ey(t,i,n.crown)}else if(n.kind==="block"){const r=n.id==="electric"?8014654:12890268,o=Ht(r,.84,.02),a=Ht(14275270,.7,.03);t.add(he(ae(i,n.crown),o)),$n(t,i,1.4,Ht(9275260,.86,0)),jn(t,i,n.crown-.35,a,.22,.5),t.userData.crownY=n.crown+.4}else if(n.kind==="villa"||n.kind==="house"){const r=Ht(n.kind==="villa"?15129803:14208963,.78,.02),o=Ht(4077618,.8,.02);t.add(he(ae(i,n.crown),r)),$n(t,i,1.1,Ht(12038566,.84,0)),t.add(he(ae(Zn(i,.16),2.5),o,n.crown-.2)),t.userData.crownY=n.crown+2.4}else if(n.kind==="bagong"){const r=Ht(9193016,.82,.02),o=Ht(15130580,.66,.03),a=Zn(i,.4);t.add(he(ae(i,n.crown,a),r)),jn(t,i,n.crown-.4,o,.25,.55);const l=Ht(9056296,.74,.03);if(e==="bagong-small"){t.add(he(ae(Zn(i,.28),4.4),l,n.crown-.2));const c=Fi(i),h=new at(new Bi(2.35,18,12,0,Math.PI*2,0,Math.PI/2),Ht(16051940,.5,.1));h.position.set(c[0],n.crown+3.6,c[1]),h.castShadow=!0,t.add(h),t.userData.crownY=Math.max(t.userData.crownY??0,n.crown+6.2)}else t.add(he(ae(Zn(i,.22),6.4),l,n.crown-.15)),t.add(he(ae(Zn(i,.55),3.2),Ht(7219231,.7),n.crown+5.6)),t.userData.crownY=Math.max(t.userData.crownY??0,n.crown+9)}else if(n.kind==="tower"){const r=Ht(9275008,.86,.02),o=Ht(10110518,.78,.02),a=Ht(12880248,.7,.03),l=cn(i),c=Ns(l,9.2),h=Ns(l,10.1),f=Ns(l,10.4),d=Ns(l,4.6);t.add(he(ae(h,4.6),r)),t.add(he(ae(c,27.4),o,4.2)),Vh(t,c,27.4,"brick",4.2),Q2(t,c,{baseY:6.2,topY:30,floorPitch:4.4,windowH:1.7,windowW:.72,gap:3.2,margin:.7,color:2761760});for(const v of[9,14,19,24,29])t.add(he(ae(Ns(l,9.55),.38),a,v));t.add(he(ae(f,2.4),o,31.2)),Qh(t,f,33.4,o),t.add(he(ae(d,6.2),o,33.6)),Qh(t,d,39.6,o);const u=new at(new Ei(5.2,2.4,8),Ht(5129791,.72));u.position.set(l[0],41.1,l[1]),u.castShadow=!0,t.add(u);const p=new Ae({map:_l(),roughness:.5,emissive:new Gt(0),emissiveIntensity:0});for(const[v,_]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=new at(new gs(.85,20),p);m.position.set(l[0]+v*4.75,36.4,l[1]+_*4.75),m.lookAt(l[0]+v*12,36.4,l[1]+_*12),t.add(m)}t.userData.crownY=42.4}else if(n.kind==="station"){const r=Ht(12887180,.8,.02),o=Ht(14537926,.7,.03),a=Ht(6963252,.74);t.add(he(ae(i,11),r)),$n(t,i,2.2,o),jn(t,i,10.2,o,.4,.7);const l=cn(i),c=new at(new Bt(16,7.2,12),o);c.position.set(l[0],14.4,l[1]),c.castShadow=!0,c.receiveShadow=!0,t.add(c);const h=new at(Jh(18,14,4.2),a);h.position.set(l[0],18,l[1]),h.castShadow=!0,t.add(h);const f=new at(new gs(1.05,24),new Ae({map:_l(),roughness:.5,emissive:new Gt(0),emissiveIntensity:0}));f.position.set(l[0],15.6,l[1]+6.1),f.lookAt(l[0],15.6,l[1]+20),t.add(f),t.userData.crownY=22.4}const s=D2(n.id,n.kind);n.kind!=="tower"&&(Vh(t,i,n.crown,s),n.id!=="hsbc"&&n.kind!=="customs"&&(n.kind==="bank"||n.kind==="slab"||n.kind==="block")&&H2(t,i,n.crown,s),n.kind==="bagong"&&G2(t,i,n.crown,s),(n.kind==="customs"||n.kind==="bank"||n.kind==="church"||n.kind==="block"||n.kind==="slab")&&I2(t,i,n.crown-.05,n.kind==="church"?"slate":"tile"))}t.userData.crownY==null&&(t.userData.crownY=n.crown)}function iy(){const n=new Map;for(const t of lr){const e=new De;e.name=t.id,e.userData.buildingId=t.id,ny(t,e),e.traverse(i=>{i.userData.buildingId=t.id}),n.set(t.id,e)}return n}const sy={pos:new N(-230,148,900),target:new N(-145,12,620)},ry={pos:new N(-170,300,1120),target:new N(-40,8,420)};function $r(){return window.innerWidth<=860?ry:sy}function oy(){const n=document.createElement("canvas");n.width=4,n.height=256;const t=n.getContext("2d");if(!t)return new Ui(n);const e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#8eafc6"),e.addColorStop(.42,"#d5c4a4"),e.addColorStop(.72,"#f0c49a"),e.addColorStop(1,"#f6d7b4"),t.fillStyle=e,t.fillRect(0,0,4,256);const i=new Ui(n);return i.colorSpace=ze,i}const tu=new URLSearchParams(location.search).has("still"),eu=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function ay(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}function ly(n){const t=new Dl;t.background=oy(),t.fog=new wo(14995636,880,2800);const e=new on(30,1,.8,7e3);e.position.copy($r().pos);const i=new hd({antialias:!0});if(!i.getContext())throw n.innerHTML='<p class="fallback">此浏览器无法显示三维模型。</p>',new Error("WebGL unavailable");i.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),i.shadowMap.enabled=!1,i.toneMapping=Mo,i.toneMappingExposure=1.02,i.outputColorSpace=ze,n.appendChild(i.domElement);const s=new C2;s.domElement.className="labels",n.appendChild(s.domElement);const{spot:r,streetLabels:o}=K2(t),a=iy();for(const P of a.values())t.add(P);const l=new dd(e,i.domElement);l.target.copy($r().target),l.enableDamping=!0,l.dampingFactor=.08,l.maxPolarAngle=Math.PI/2-.08,l.minPolarAngle=.28,l.minDistance=28,l.maxDistance=2400,l.zoomSpeed=.72,l.rotateSpeed=.52,l.update();const c=new at(new So(.945,1,72),new Nu({color:9321266,transparent:!0,opacity:.55,side:Te,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.visible=!1,c.renderOrder=2,t.add(c);const h=new Map;for(const P of lr){const k=a.get(P.id);if(!k)continue;const[I,W]=Ox(P.parts),F=document.createElement("button");F.type="button",F.className="pin",F.textContent=P.pin,F.addEventListener("click",X=>{X.stopPropagation(),x.select(P.id)});const Z=new gl(F),ot=Number(k.userData.crownY)||P.crown;Z.position.set(I,ot+6,W),t.add(Z),h.set(P.id,{obj:Z,el:F})}let f=null,d=null;const u=new tt,p=new Ku;let v=!1,_=0,m=0,y=!1,w=null;function M(P,k,I=1.35){if(eu||tu){e.position.copy(P),l.target.copy(k),l.enabled=!0,l.update(),w=null;return}w={t:0,dur:I,fromP:e.position.clone(),toP:P.clone(),fromT:l.target.clone(),toT:k.clone()},l.enabled=!1}function S(P){const k=a.get(P),I=jd(P),W=new Cn().setFromObject(k??new xe),F=W.getCenter(new N),Z=W.getSize(new N),ot=Math.max(Z.x,Z.y,Z.z,12),X=el.clamp(ot*1.85+36,42,260),nt=new N(-.42,.5,.62);I&&(I.kind==="customs"||I.kind==="bank"||I.id==="xintai")?nt.set(.82,.32,.36):(I==null?void 0:I.kind)==="tower"?nt.set(-.62,.34,.66):(I==null?void 0:I.kind)==="church"&&nt.set(-.2,.38,.86),nt.normalize();const lt=F.clone().add(nt.multiplyScalar(X));lt.y=Math.max(lt.y,16);const Mt=F.clone();if(Mt.y=Math.min(Math.max(Z.y*.38,2),16),window.innerWidth>=860){const rt=Mt.clone().sub(lt).normalize(),Tt=new N().crossVectors(rt,new N(0,1,0)).normalize();lt.add(Tt.multiplyScalar(X*.34))}return{pos:lt,target:Mt}}function b(){var P,k;for(const[I,W]of a){let F=0,Z=0;I===f?(F=7028012,Z=.32):I===d&&(F=4863016,Z=.16),W.traverse(ot=>{const nt=ot.material,lt=Array.isArray(nt)?nt:nt?[nt]:[];for(const Mt of lt){const rt=Mt;rt.emissive&&(rt.emissive.setHex(F),rt.emissiveIntensity=Z)}}),(P=h.get(I))==null||P.el.classList.toggle("is-active",I===f),(k=h.get(I))==null||k.el.classList.toggle("is-hover",I===d&&I!==f)}}function g(P){if(!P){c.visible=!1,r.intensity=0;return}const k=a.get(P);if(!k)return;const I=new Cn().setFromObject(k),W=I.getCenter(new N),F=I.getSize(new N);c.visible=!0,c.position.set(W.x,.2,W.z);const Z=Math.max(F.x,F.z)*.5+3;c.scale.set(Z,Z,1),r.intensity=46,r.position.set(W.x-18,W.y+F.y+36,W.z+16),r.target.position.copy(W),r.target.updateMatrixWorld()}const x={onChange(){},select(P){f=P;const k=!!(P&&a.has(P));if(b(),P){if(k){g(P);const I=S(P);M(I.pos,I.target)}}else{g(null);const I=$r();M(I.pos,I.target,1.5)}x.onChange(P),document.body.classList.toggle("is-open",!!P)},setHovered(P){d!==P&&(d=P,b(),i.domElement.style.cursor=P?"pointer":"")}};function A(){p.setFromCamera(u,e);const P=p.intersectObjects([...a.values()],!0);for(const k of P){let I=k.object;for(;I;){const W=I.userData.buildingId;if(W)return W;I=I.parent}}return null}i.domElement.addEventListener("pointerdown",P=>{_=P.clientX,m=P.clientY,y=!1}),i.domElement.addEventListener("pointermove",P=>{const k=i.domElement.getBoundingClientRect();u.x=(P.clientX-k.left)/k.width*2-1,u.y=-((P.clientY-k.top)/k.height)*2+1,v=!0,Math.hypot(P.clientX-_,P.clientY-m)>5&&(y=!0)}),i.domElement.addEventListener("pointerup",P=>{if(y||Math.hypot(P.clientX-_,P.clientY-m)>5)return;const k=i.domElement.getBoundingClientRect();u.x=(P.clientX-k.left)/k.width*2-1,u.y=-((P.clientY-k.top)/k.height)*2+1;const I=A();I&&x.select(I)}),i.domElement.addEventListener("pointerleave",()=>{x.setHovered(null)});function R(){const P=n.clientWidth||window.innerWidth,k=n.clientHeight||window.innerHeight;e.aspect=P/Math.max(k,1),e.updateProjectionMatrix(),i.setSize(P,k,!1),s.setSize(P,k)}R(),window.addEventListener("resize",R),new ResizeObserver(()=>R()).observe(n);const U=new Ju;function H(){var k;const P=Math.min(U.getDelta(),.05);if(w){w.t+=P;const I=ay(Math.min(1,w.t/w.dur));e.position.lerpVectors(w.fromP,w.toP,I),l.target.lerpVectors(w.fromT,w.toT,I),w.t>=w.dur&&(w=null,l.enabled=!0,l.update())}else l.update();if(v){v=!1;const I=A();x.setHovered(I)}for(const I of o){const W=e.position.distanceTo(I.position)<640;I.element.style.display=W?"":"none"}for(const[I,W]of h){const F=e.position.distanceTo(W.obj.position),Z=I===f||I===d||F<460;W.el.style.display=Z?"":"none";const ot=el.clamp(1.25-F/1400,.55,1);W.el.style.opacity=I===f?"1":ot.toFixed(3)}i.render(t,e),s.render(t,e),n.classList.contains("is-ready")||(n.classList.add("is-ready"),(k=document.getElementById("boot"))==null||k.remove(),window.setTimeout(z,50)),requestAnimationFrame(H)}let D=!1;function z(){if(D)return;D=!0,i.shadowMap.enabled=!0;const P=new vs(i);t.environment=P.fromScene(new fd,.04).texture,t.environmentIntensity=.22,P.dispose()}requestAnimationFrame(H);const V=new URLSearchParams(location.search).get("view");if(V==="wide")e.position.set(-220,460,1480),l.target.set(-60,12,180),l.update();else if(V==="street"){const P=a.get("customs"),I=new Cn().setFromObject(P??new xe).getCenter(new N);e.position.set(I.x-42,5.4,I.z-28),l.target.set(I.x-8,10,I.z+6),l.update()}else if(!eu&&!tu){const P=$r(),k=P.pos.clone().multiplyScalar(1.08);k.y+=60,e.position.copy(k),M(P.pos,P.target,1.8)}return x}function ke(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}function as(n){return ke(n).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")}function nu(n){return n.map(t=>t.type==="ul"?`<ul>${(t.items??[]).map(i=>`<li>${as(i)}</li>`).join("")}</ul>`:`<p>${as(t.text??"")}</p>`).join("")}function cy(n,t){const e=document.createElement("button");e.type="button",e.className="entry",e.dataset.id=n.id;const i="";return e.innerHTML=`${i}<span class="entry-copy"><span class="entry-name">${ke(n.name)}</span><span class="entry-meta">${ke(n.listNote)}</span></span>`,e}function iu(n,t,e){var a;const i=t.aliases.length?`<p class="alias">${ke(t.aliases.join(" · "))}</p>`:"",s=[t.district,t.address].filter(Boolean).join(" · "),r=t.inScene?"":'<p class="unmodeled-note">这篇在名录里，尚未放进这一版沿江模型。</p>';let o="";if(t.essay){const l=t.essay,c=l.facts.map(p=>`<li>${as(p)}</li>`).join(""),h=l.asides.map(p=>`<section class="aside${p.caution?" is-caution":""}"><h3>${ke(p.title)}</h3>${nu(p.blocks)}</section>`).join(""),f=lf(l.nearby).filter(p=>p.id!==t.id),d=f.length?f.map(p=>`<button type="button" class="near" data-id="${ke(p.id)}">${ke(p.name)}<span>${ke(p.listNote)}</span></button>`).join(""):`<p class="nearby-text">${as(l.nearby)}</p>`,u=l.sources.map(p=>`<li><a href="${ke(p.url)}" target="_blank" rel="noreferrer">${ke(p.title)}</a></li>`).join("");o=`
      <p class="lead">${as(l.lead)}</p>
      ${c?`<ul class="fact-list">${c}</ul>`:""}
      <div class="story">${nu(l.story)}</div>
      ${h}
      ${r}
      <section class="near-block"><h3>附近还可看</h3><div class="near-list">${d}</div></section>
      <details class="sources"><summary>资料</summary><ul>${u}</ul>${t.inScene?'<p class="position-note">平面位置来自 OpenStreetMap 建筑轮廓（2026-12-05），不是测绘坐标。模型高度除汉口水塔外都是示意。</p>':""}</details>
    `}else if(t.card){const l=t.card;o=`
      <ul class="fact-list">${[l.address,l.era,l.level,l.typology].filter(Boolean).map(h=>`<li>${ke(h)}</li>`).join("")}</ul>
      ${l.summary?`<div class="prose"><p>${as(l.summary)}</p></div>`:""}
      ${l.gaps?`<p class="gaps">待补：${ke(l.gaps)}</p>`:""}
      ${l.source?`<p class="gaps">来源：${ke(l.source)}</p>`:""}
      ${r}
    `}else o=`
      <div class="prose"><p>${ke(t.caption)}</p></div>
      <div class="pending"><p class="pending-mark">讲解编撰中</p><p>这篇说明还在写。上面只保留已经核对过的地点、时代与保护身份。</p></div>
    `;n.hidden=!1,n.innerHTML=`
    <div class="panel-bar"><button type="button" class="close" id="panel-close">关闭</button></div>
    <p class="kicker">${ke(t.heritage??t.listNote)}</p>
    <h2 id="panel-title">${ke(t.name)}</h2>
    ${i}
    ${s?`<p class="where">${ke(s)}</p>`:""}
    ${o}
  `,(a=n.querySelector("#panel-close"))==null||a.addEventListener("click",()=>e(null)),n.querySelectorAll(".near").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.id;c&&e(c)})})}const Nd=window.matchMedia("(max-width: 860px)");function hy(){os(!1)}function os(n){const t=document.body.classList.contains("is-block");document.body.classList.toggle("list-open",n&&(t||Nd.matches));const e=document.querySelector("#index-toggle");if(!e)return;const i=document.body.classList.contains("list-open");e.textContent=i?"收起":"名录",e.setAttribute("aria-expanded",i?"true":"false")}function uy(n){const t=document.querySelector("#index-list"),e=document.querySelector("#panel"),i=document.querySelector("#overview"),s=document.querySelector("#index-toggle");if(!t||!e||!i||!s)throw new Error("页面结构缺失");const r=e,o=new Map,a=Zs.filter(d=>d.inScene),l=(d,u)=>{d.addEventListener("click",()=>{os(!1),n.onSelect(u.id)}),u.inScene&&(d.addEventListener("pointerenter",()=>n.onHover(u.id)),d.addEventListener("pointerleave",()=>n.onHover(null))),o.set(u.id,d)};Zs.forEach(d=>{const u=cy(d);d.inScene||u.classList.add("is-text"),l(u,d),t.appendChild(u)}),i.addEventListener("click",()=>{os(!1),n.onOverview()}),s.addEventListener("click",()=>{os(!document.body.classList.contains("list-open"))}),Nd.addEventListener("change",()=>os(!1)),os(!1);let c=null,h=0;function f(d){var v;const u=++h;if(document.body.classList.toggle("is-open",!!d),!d){r.hidden=!0,r.innerHTML="";return}const p=au(d);if(p){if(p.essay||p.card){iu(r,p,n.onSelect);return}r.hidden=!1,r.innerHTML=`
      <div class="panel-bar"><button type="button" class="close" id="panel-close">关闭</button></div>
      <p class="kicker">${ke(p.heritage??p.listNote)}</p>
      <h2>${ke(p.name)}</h2>
      <p class="gaps">正在读这篇。</p>
    `,(v=r.querySelector("#panel-close"))==null||v.addEventListener("click",()=>n.onSelect(null)),af(p).then(()=>{u===h&&iu(r,p,n.onSelect)}).catch(()=>{if(u!==h)return;const _=r.querySelector(".gaps");_&&(_.textContent="这篇暂时没有打开，请再点一次。")})}}return window.addEventListener("keydown",d=>{const u=d.target;if(u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"))return;if(d.key==="Escape"){n.onSelect(null);return}if(!["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(d.key))return;d.preventDefault();const p=a.map(m=>m.id),v=d.key==="ArrowDown"||d.key==="ArrowRight",_=c?p.indexOf(c):-1;if(_<0){n.onSelect(v?p[0]:p[p.length-1]);return}n.onSelect(p[(_+(v?1:-1)+p.length)%p.length])}),{setSelected(d){c=d;for(const[u,p]of o){const v=u===d;p.classList.toggle("is-active",v),p.setAttribute("aria-pressed",v?"true":"false"),v&&p.scrollIntoView({block:"nearest",inline:"nearest"})}f(d)},setHovered(d){for(const[u,p]of o)p.classList.toggle("is-hover",u===d)}}}ft(()=>Promise.resolve({}),__vite__mapDeps([0]));ft(()=>Promise.resolve({}),__vite__mapDeps([1]));ft(()=>Promise.resolve({}),__vite__mapDeps([2]));const Ud=document.querySelector("#stage"),Od=document.querySelector("#plan"),Vl=[...document.querySelectorAll("#modes [data-mode]")];if(!Ud||!Od||!Vl.length)throw new Error("缺少舞台");const su=Ud,xl=Od;let Fd="model";const zd=new URLSearchParams(location.search).get("block")==="bagong";zd&&document.body.classList.add("is-block");let ni=null,vn=null;const ru=uy({onSelect:n=>{if(vn){vn.select(n);return}vo(n)},onHover:n=>{var t;return(t=vn??ni)==null?void 0:t.setHovered(n)},onOverview:()=>{if(vn){vn.select(null),vn.settle();return}vo(null)}});var ou;if(zd){const n=document.querySelector(".eyebrow"),t=document.querySelector("h1"),e=document.createElement("a");e.id="block-return",e.href="/wuhan-vista/",e.textContent="返回沿江",(ou=document.querySelector(".top-actions"))==null||ou.prepend(e),n&&(n.textContent="街区样板 · 晴朗下午"),t&&(t.textContent="巴公房子历史街区");const i=document.querySelector("#hud .hint"),s=document.querySelector("#hud .legal");i&&(i.textContent="拖动旋转，滚轮或双指缩放。点建筑读讲解。"),s&&(s.textContent="道路和建筑轮廓来自 OpenStreetMap（WGS84）。缺坐标的名录建筑没有放进画面。© OpenStreetMap contributors"),vn=y2(su),vn.onChange=r=>ru.setSelected(r)}else ni=ly(su),ni.onChange=n=>ru.setSelected(n);function Bd(n){Fd=n,document.body.dataset.mode=n;for(const t of Vl)t.setAttribute("aria-pressed",t.dataset.mode===n?"true":"false")}function vo(n){if(Bd("model"),xl.hidden=!0,vn){vn.select(n);return}ni==null||ni.select(n)}async function dy(n){Bd(n),xl.hidden=!1;const t=await ft(()=>import("./plans-asb9bGeC.js"),[]);Fd===n&&t.renderPlan(xl,n,e=>vo(e))}for(const n of Vl)n.addEventListener("click",()=>{hy();const t=n.dataset.mode;t==="now"||t==="then"?dy(t):vo(null)});const Zr=new URLSearchParams(location.search).get("focus");Zr&&au(Zr)&&(vn?vn.select(Zr):ni==null||ni.select(Zr));
