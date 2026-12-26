// 中文前端 JS 版：移植自 spike/frontend/zh_frontend.py
// 差异：pypinyin 词组读音改为「词组覆盖表 + 6763 常用字默认读音」。
'use strict';
// 英文单词 -> 近似中文音节（模型只学过中文音节与字母读音，真英文发音需扩训练数据）
const EN_WORDS={
the:"ze5",a:"e5",an:"en1",and:"an1 de5",or:"o1 er3",of:"e5 fu2",to:"tu1",in:"yin1",on:"an1",for:"fo1 er3",with:"wei1 zi5",is:"yi1 zi5",are:"a1 er3",be:"bi1",this:"zi4 si1",that:"zai1 te5",it:"yi1 te5",as:"ai1 zi5",at:"ai1 te5",by:"bai4",from:"fu1 lang1 mu3",not:"na1 te5",but:"ba1 te5",can:"ken1",will:"wei1 ou3",should:"xiu1 de5",may:"mei1",more:"mo1 er3",most:"mo1 si1 te5",other:"a1 ze5",than:"zan1",then:"zen1",when:"wen1",which:"wei1 qi2",who:"hu1",what:"wo1 te5",how:"hao1",all:"o1 ou3",each:"yi1 qi2",per:"po1 er3",day:"dei1",days:"dei1 zi5",time:"tai1 mu3",year:"ye1 er3",years:"ye1 er3 zi5",patient:"pei1 shen5 te5",patients:"pei1 shen5 ci5",doctor:"dao1 ke5 te5",nurse:"ne1 si5",hospital:"ha1 si1 pi1 tou3",medicine:"mei1 di2 xin1",medical:"mei1 di2 ke5 ou3",health:"hai1 si5",disease:"di2 zi1 zi5",treatment:"cui1 te5 men5 te5",therapy:"sai1 ra1 pi1",diagnosis:"dai1 e5 ge1 nao1 xi1 si5",symptom:"xin1 te5 mu3",symptoms:"xin1 te5 mu3 zi5",blood:"bu1 la1 de5",pressure:"pu1 lei1 she5",sugar:"xiu1 ge5",glucose:"ge1 lu1 ke1 si5",insulin:"yin1 se5 lin2",diabetes:"dai1 e5 bi1 ti1 zi5",cancer:"ken1 se5",heart:"ha1 te5",lung:"lang1",liver:"li1 wo5",kidney:"ki1 ni2",brain:"bu1 rei1 en1",pain:"pei1 en1",fever:"fi1 wo5",infection:"yin1 fei1 ke5 shen5",virus:"wai1 re5 si1",bacteria:"bai1 ti1 ri5 e5",antibiotic:"an1 ti1 bai1 o1 ti1 ke5",dose:"dou1 si5",dosage:"dou1 xi1 ji2",tablet:"tai1 bu1 li4 te5",injection:"yin1 jie1 ke5 shen5",surgery:"se1 je5 ri5",operation:"o1 pe5 rei1 shen5",test:"tei1 si1 te5",result:"ri2 zao1 te5",results:"ri2 zao1 ci5",normal:"nao1 mo5",level:"lei1 wo5",levels:"lei1 wo5 zi5",high:"hai1",low:"lou1",acute:"e5 kiu1 te5",chronic:"ke1 la1 ni2 ke5",severe:"si1 wei1 er3",mild:"mai1 ou3 de5",risk:"ri1 si1 ke5",care:"kei1 er3",clinical:"ke1 li1 ni2 ke5 ou3",study:"si1 da1 di2",trial:"cai1 ou3",group:"ge1 lu1 pu3",control:"ken1 cou1 ou3",randomized:"ran1 de5 mai1 zi4 de5",double:"da1 bo5",blind:"bu1 lai1 en1 de5",placebo:"pu1 la1 xi1 bo1",effect:"yi1 fei1 ke5 te5",effective:"yi1 fei1 ke5 ti2 fu5",safety:"sei1 fe5 ti2",adverse:"ai1 de5 wo5 si5",event:"yi1 wen1 te5",events:"yi1 wen1 ci5",death:"dei1 si5",survival:"se5 wai1 wo5",rate:"rei1 te5",ratio:"rei1 xi1 ou1",odds:"o1 zi5",hazard:"hai1 ze5 de5",confidence:"ken1 fi1 den5 si5",interval:"yin1 te5 wo5",significant:"xi1 ge1 ni2 fi1 ken5 te5",analysis:"e5 nai1 le5 xi1 si5",data:"dei1 te5",method:"mei1 se5 de5",methods:"mei1 se5 zi5",conclusion:"ken1 ke1 lu1 zhen5",background:"bai1 ge1 lang1 de5",objective:"o1 bu1 jie1 ti2 fu5",primary:"pu1 lai1 mei1 ri5",secondary:"sei1 ken1 dei1 ri5",outcome:"ao1 te5 ka1 mu3",endpoint:"en1 de5 po1 yin1 te5",baseline:"bei1 si1 lai1 en1",follow:"fa1 lou1",up:"a1 pu3",week:"wei1 ke5",weeks:"wei1 ke5 si5",month:"man1 si5",months:"man1 si5",hour:"ao1 er3",hours:"ao1 er3 zi5",minute:"mi1 ni2 te5",minutes:"mi1 ni2 ci5",daily:"dei1 li2",weekly:"wei1 ke5 li2",twice:"tuai1 si5",once:"wan1 si5",oral:"o1 ro5",intravenous:"yin1 ce1 wei1 ne5 si5",vaccine:"wai1 ke5 xin1",antibody:"an1 ti1 ba1 di2",antigen:"an1 ti1 zhen1",immune:"yi1 miu1 en1",inflammation:"yin1 fu1 la1 mei1 shen5",tumor:"tu1 mo5",tumour:"tu1 mo5",cell:"sai1 ou3",cells:"sai1 ou3 zi5",gene:"ji1 en1",protein:"pu1 lou1 ti1 en1",receptor:"ri2 sei1 te5",enzyme:"en1 zai1 mu3",hormone:"ho1 mou1 en1",vitamin:"wai1 te5 mi2 en1",calcium:"kai1 er3 xi1 e5 mu3",potassium:"pe5 tai1 xi1 e5 mu3",sodium:"sou1 di2 e5 mu3",creatinine:"ke1 li1 a1 ti2 nin2",cholesterol:"ke1 lei1 si1 te5 lou2",hypertension:"hai1 pe5 ten1 shen5",stroke:"si1 cou1 ke5",pneumonia:"niu1 mou1 ni2 e5",asthma:"ai1 si1 me5",hepatitis:"hai1 pe5 tai1 ti1 si5",renal:"ri2 no5",cardiac:"ka1 di2 ai1 ke5",pulmonary:"pu1 er3 me5 nei1 ri5",gastric:"gai1 si1 ci1 ke5",hepatic:"hai1 pai1 ti2 ke5",neural:"niu1 ro5",mental:"men1 to5",depression:"di2 pu1 lei1 shen5",anxiety:"an1 zai1 e5 ti2",sleep:"si1 li1 pu3",diet:"dai1 e5 te5",exercise:"ai1 ke5 se5 sai1 zi5",weight:"wei1 te5",body:"ba1 di2",mass:"mai1 si5",index:"yin1 dei1 ke5 si5",age:"ei1 ji2",male:"mei1 ou3",female:"fi1 mei1 ou3",children:"qi1 ou3 zhen5",adult:"e5 da1 ou3 te5",elderly:"ai1 ou3 de5 li2",pregnant:"pu1 lei1 ge1 nen5 te5",pregnancy:"pu1 lei1 ge1 nen5 xi1",birth:"bo1 si5",weight2:"wei1 te5",height:"hai1 te5",temperature:"tan1 pe5 ra1 qie5",respiratory:"ri2 si1 pe5 ra1 to1 ri5",oxygen:"o1 ke5 xi1 zhen1",saturation:"sai1 qie5 rei1 shen5",pulse:"pao1 si5",artery:"a1 te5 ri5",vein:"wei1 en1",muscle:"ma1 so5",bone:"bou1 en1",skin:"si1 kin1",eye:"ai1",ear:"yi1 er3",nose:"nou1 zi5",throat:"sou1 lou1 te5",chest:"qie1 si1 te5",abdomen:"ai1 bu1 de5 men5",back:"bai1 ke5",head:"hai1 de5",neck:"nei1 ke5",arm:"a1 mu3",leg:"lei1 ge5",hand:"han1 de5",foot:"fu1 te5",finger:"fin1 ge5",joint:"zhuo1 yin1 te5",nerve:"no1 fu5",spine:"si1 pai1 en1",breast:"bu1 lei1 si1 te5",prostate:"pu1 la1 si1 tei1 te5",uterus:"you1 te5 re5 si5",ovary:"ou1 wei5 ri5",colon:"kou1 len5",rectum:"rei1 ke5 te5 mu3",esophagus:"yi1 sa1 fe5 ge5 si5",stomach:"si1 da1 me5 ke5",intestine:"yin1 tei1 si1 tin1",pancreas:"pan1 ke1 ri5 e5 si5",thyroid:"sai1 rui1 de5",adrenal:"e5 zui1 no5",pituitary:"pi2 tu1 e5 tei1 ri5",lymph:"lin1 fu5",node:"nou1 de5",marrow:"mai1 lou1",plasma:"pu1 lai1 zi5 me5",serum:"xi1 re5 mu3",urine:"you1 rin2",stool:"si1 tu1 ou3",sputum:"si1 piu1 te5 mu3",biopsy:"bai1 o1 pu1 xi1",imaging:"yi1 mei1 jin1",ultrasound:"a1 ou3 ce5 sang1 de5",scan:"si1 ken1",screening:"si1 ke1 li1 nin1",prevention:"pu1 ri2 wen1 shen5",diagnostic:"dai1 e5 ge1 na1 si1 ti2 ke5",prognosis:"pu1 la1 ge1 nou1 xi1 si5",mortality:"mo1 tai1 li2 ti2",morbidity:"mo1 bi1 di2 ti2",incidence:"yin1 xi1 den5 si5",prevalence:"pu1 lei1 wei5 len5 si5",sensitivity:"sen1 si1 ti2 wei1 ti2",specificity:"si1 pe5 xi1 fi1 xi1 ti2",accuracy:"ai1 kiu1 re5 xi1",surgery2:"se1 je5 ri5",chemotherapy:"ki1 mou1 sai1 ra1 pi1",radiotherapy:"rei1 di2 ou1 sai1 ra1 pi1",immunotherapy:"yi1 miu1 nou1 sai1 ra1 pi1",targeted:"ta1 ji2 ti2 de5",drug:"zua1 ge5",drugs:"zua1 ge5 zi5",agent:"ei1 zhen1 te5",compound:"ken1 pao1 en1 de5",molecule:"ma1 li2 kiu1 ou3",inhibitor:"yin1 hi1 bi1 te5",agonist:"ai1 ge5 ni1 si1 te5",antagonist:"an1 tai1 ge5 ni1 si1 te5",blocker:"bu1 la1 ke5",statin:"si1 tai1 tin1",aspirin:"ai1 si1 pi1 lin2",metformin:"mei1 te5 fo1 min2",warfarin:"wo1 fe5 lin2",heparin:"hai1 pe5 lin2",penicillin:"pei1 ni2 xi1 lin2",insulin2:"yin1 se5 lin2",steroid:"si1 ti1 rui1 de5",opioid:"ou1 pi1 ou1 de5",sedative:"sei1 de5 ti2 fu5",anesthesia:"ai1 ni1 si1 si1 zhe5",analgesia:"ai1 no1 ji1 xi1 e5",anticoagulant:"an1 ti1 kou1 ai1 giu1 len5 te5",antiplatelet:"an1 ti1 pu1 lei1 te5 li4 te5",diuretic:"dai1 you1 rei1 ti2 ke5",antihypertensive:"an1 ti1 hai1 pe5 ten1 xi1 fu5",antidiabetic:"an1 ti1 dai1 e5 bei1 ti2 ke5",antidepressant:"an1 ti1 di2 pu1 lei1 sen5 te5",antipsychotic:"an1 ti1 sai1 ka1 ti2 ke5",antiviral:"an1 ti1 wai1 ro5",antifungal:"an1 ti1 fan1 ge5 ou3",antibacterial:"an1 ti1 bai1 ti1 ri5 ou3",hello:"he2 lou1",world:"wo1 ou3 de5",thank:"sai1 en1 ke5",thanks:"sai1 en1 ke5 si5",please:"pu1 li1 zi5",yes:"ye1 si5",no:"nou1",good:"gu1 de5",bad:"bai1 de5",new:"niu1",old:"ou1 ou3 de5",first:"fo1 si1 te5",second:"sei1 ken1 de5",third:"so1 de5",one:"wan1",two:"tu1",three:"sui1",four:"fo1",five:"fai1 fu5",six:"xi1 ke5 si5",seven:"sei1 wen5",eight:"ei1 te5",nine:"nai1 en1",ten:"ten1",hundred:"han1 zuo5 de5",thousand:"sao1 zen5 de5",million:"mi1 li2 en1",percent:"po1 sen1 te5",point:"po1 yin1 te5",plus:"pu1 la1 si5",minus:"mai1 ne5 si5",equal:"yi1 kuo5",greater:"ge1 lei1 te5",less:"lei1 si5",between:"bi1 tui1 en1",among:"e5 man1",within:"wei1 zin1",without:"wei1 zao1 te5",during:"du1 rin1",before:"bi1 fo1",after:"ai1 fe5 te5",over:"ou1 wo5",under:"an1 de5",about:"e5 bao1 te5",approximately:"e5 pu1 la1 ke5 si1 mei1 te5 li2",however:"hao1 ai1 wo5",therefore:"zei1 fo1",although:"o1 ou3 zou1",because:"bi1 ko1 zi5",thus:"za1 si5",hence:"hen1 si5",furthermore:"fo1 ze5 mo1",moreover:"mo1 lou1 wo5",instead:"yin1 si1 tei1 de5",otherwise:"a1 ze5 wai1 zi5",overall:"ou1 wo5 o1 ou3",total:"tou1 to5",mean:"mi1 en1",median:"mi1 di2 en1",range:"rei1 en1 ji2",standard:"si1 tan1 de5 de5",deviation:"di1 wei1 ei1 shen5",error:"ai1 re5",value:"wai1 liu1",values:"wai1 liu1 zi5",significant2:"xi1 ge1 ni2 fi1 ken5 te5",difference:"di1 fe5 ren5 si5",increase:"yin1 ke1 li1 si5",decrease:"di2 ke1 li1 si5",improve:"yin1 pu1 lu1 fu5",improvement:"yin1 pu1 lu1 fu5 men5 te5",reduce:"ri2 diu1 si5",reduction:"ri2 da1 ke5 shen5",prevent:"pu1 ri2 wen1 te5",cause:"ko1 zi5",caused:"ko1 zi4 de5",associated:"e5 sou1 xi1 ei1 ti2 de5",association:"e5 sou1 xi1 ei1 shen5",correlation:"ko1 ri2 lei1 shen5",factor:"fai1 ke5 te5",factors:"fai1 ke5 te5 zi5",mechanism:"mei1 ke5 ni2 ze5 mu3",pathway:"pai1 si5 wei1",signal:"xi1 ge1 no5",expression:"yi1 ke5 si1 pu1 lei1 shen5",mutation:"miu1 tei1 shen5",variant:"wai1 ri5 en1 te5",genetic:"ji1 nei1 ti2 ke5",genome:"ji1 nou1 mu3",sequence:"xi1 ku1 en1 si5",structure:"si1 zua1 ke5 qie5",function:"fan1 ke5 shen5",activity:"ai1 ke5 ti2 wei1 ti2",binding:"bai1 en1 din1",affinity:"e5 fi1 ni2 ti2",concentration:"ken1 sen1 cei1 shen5",volume:"wo1 liu1 mu3",area:"ai1 ri5 e5",length:"len1 si5",width:"wei1 si5",depth:"dei1 pu1 si5",size:"sai1 zi5",small:"si1 mo1 ou3",large:"la1 ji2",big:"bi1 ge5",long:"lang1",short:"xiao1 te5",early:"o1 li2",late:"lei1 te5",acute2:"e5 kiu1 te5",severe2:"si1 wei1 er3",serious:"xi1 ri5 e5 si5",important:"yin1 po1 ten5 te5",major:"mei1 je5",minor:"mai1 ne5",common:"ka1 men5",rare:"rei1 er3",frequent:"fu1 li1 ku1 en1 te5",possible:"pa1 se5 bo5",likely:"lai1 ke5 li2",unlikely:"an1 lai1 ke5 li2",certain:"so1 ten5",clear:"ke1 li1 er3",strong:"si1 cuang1",weak:"wei1 ke5",positive:"pa1 ze5 ti2 fu5",negative:"nei1 ge5 ti2 fu5",active:"ai1 ke5 ti2 fu5",inactive:"yin1 ai1 ke5 ti2 fu5",direct:"di2 rei1 ke5 te5",indirect:"yin1 di2 rei1 ke5 te5",specific:"si1 pe5 xi1 fi1 ke5",general:"jie1 ne5 ro5",special:"si1 pei1 sho5",similar:"xi1 mi2 le5",different:"di1 fe5 ren5 te5",same:"sei1 mu3",single:"xin1 go5",multiple:"ma1 ou3 ti2 po5",various:"wai1 ri5 e5 si5",several:"sei1 wo5 ro5",many:"mei1 ni2",much:"ma1 qi2",few:"fiu1",little:"li1 to5",enough:"yi1 na1 fu5",too:"tu1",very:"wei1 ri5",quite:"kuai1 te5",rather:"ra1 ze5",almost:"o1 ou3 mo1 si1 te5",nearly:"ni1 er3 li2",exactly:"yi1 ge1 zai1 ke5 te5 li2",mainly:"mei1 en1 li2",mostly:"mo1 si1 te5 li2",partly:"pa1 te5 li2",fully:"fu1 li2",completely:"ken1 pu1 li1 te5 li2",partially:"pa1 she5 li2",recently:"ri2 sen1 te5 li2",currently:"ka1 ren5 te5 li2",previously:"pu1 li1 wei1 e5 si5 li2",initially:"yi1 ni2 she5 li2",finally:"fai1 ne5 li2",eventually:"yi1 wen1 qiu1 e5 li2",gradually:"ge1 ra1 jiu1 e5 li2",rapidly:"rai1 pi1 de5 li2",slowly:"si1 lou1 li2",quickly:"kuai1 ke5 li2",carefully:"kei1 er3 fe5 li2",closely:"ke1 lou1 si5 li2",widely:"wai1 de5 li2",commonly:"ka1 men5 li2",typically:"ti1 pi2 ke5 li2",usually:"you1 zhuo5 li2",generally:"jie1 ne5 re5 li2",frequently:"fu1 li1 ku1 en1 te5 li2",occasionally:"o1 kei1 zhe5 ne5 li2",rarely:"rei1 er3 li2",never:"nei1 wo5",always:"o1 ou3 wei1 zi5",often:"o1 fen5",sometimes:"sa1 mu3 tai1 mu3 zi5",seldom:"sei1 den5",hardly:"ha1 de5 li2",barely:"bei1 er3 li2",scarcely:"si1 kei1 er3 si5 li2",online:"an1 lai1 en1",offline:"o1 fu5 lai1 en1",app:"ai1 pu3",web:"wei1 bu5",internet:"yin1 te5 nei1 te5",computer:"ken1 piu1 te5",phone:"fou1 en1",mobile:"mou1 bai1 ou3",screen:"si1 ke1 li1 en1",button:"ba1 ten5",click:"ke1 li1 ke5",download:"dao1 en1 lou1 de5",upload:"a1 pu3 lou1 de5",file:"fai1 ou3",folder:"fou1 ou3 de5",image:"yi1 mi2 ji2",video:"wei1 di2 ou1",audio:"o1 di2 ou1",text:"tei1 ke5 si1 te5",voice:"wo1 yi1 si5",sound:"sao1 en1 de5",music:"miu1 zi2 ke5",book:"bu1 ke5",paper:"pei1 pe5",article:"a1 ti2 ke5 ou3",chapter:"qai1 te5",section:"sei1 ke5 shen5",page:"pei1 ji2",table:"tei1 bo5",figure:"fi1 gie5",list:"li1 si1 te5",question:"kui1 si5 chen5",answer:"an1 se5",problem:"pu1 la1 bu1 len5",solution:"se5 lu1 shen5",example:"yi1 ge1 zai1 mu3 po5",case:"kei1 si5",cases:"kei1 xi1 zi5",report:"ri2 po1 te5",review:"ri2 wei1 you1",guideline:"gai1 de5 lai1 en1",guidelines:"gai1 de5 lai1 en1 zi5",consensus:"ken1 sen1 se5 si5",recommendation:"rei1 ke5 men1 dei1 shen5",evidence:"ai1 wei1 den5 si5",practice:"pu1 rai1 ke5 ti2 si5",management:"mai1 ni2 ji2 men5 te5",diagnosis2:"dai1 e5 ge1 nao1 xi1 si5",screening2:"si1 ke1 li1 nin1",monitoring:"ma1 ni2 te5 rin1",followup:"fa1 lou1 a1 pu3",discharge:"di1 si5 qa1 ji2",admission:"ai1 de5 mi1 shen5",emergency:"yi1 mo1 zhen5 xi1",intensive:"yin1 ten1 xi1 fu5",unit:"you1 ni2 te5",ward:"wo1 de5",clinic:"ke1 li1 ni2 ke5",outpatient:"ao1 te5 pei1 shen5 te5",inpatient:"yin1 pei1 shen5 te5",referral:"ri2 fo1 ro5",consultation:"ken1 so5 tei1 shen5",examination:"yi1 ge1 zai1 mi2 nei1 shen5",history:"hi1 si5 te5 ri5",physical:"fi1 zi2 ke5 ou3",laboratory:"lai1 be5 ra1 to1 ri5",radiology:"rei1 di2 o1 le5 ji2",pathology:"pe5 sa1 le5 ji2",microbiology:"mai1 ke1 lou1 bai1 o1 le5 ji2",pharmacy:"fa1 me5 xi1",nursing:"no1 xin1",rehabilitation:"ri2 he5 bi1 li2 tei1 shen5",nutrition:"niu1 ci1 shen5",psychology:"sai1 ka1 le5 ji2",psychiatry:"sai1 kai1 e5 ci1",neurology:"niu1 ra1 le5 ji2",cardiology:"ka1 di2 o1 le5 ji2",oncology:"an1 ka1 le5 ji2",pediatrics:"pi1 di2 ai1 ci1 ke5 si5",geriatrics:"jie1 ri5 ai1 ci1 ke5 si5",obstetrics:"o1 bu1 si1 tei1 ci1 ke5 si5",gynecology:"gai1 ne5 ka1 le5 ji2",ophthalmology:"o1 fu5 sai1 mo1 le5 ji2",dermatology:"do1 me5 ta1 le5 ji2",orthopedics:"o1 so1 pi1 di2 ke5 si5",urology:"you1 ra1 le5 ji2",nephrology:"ne5 fu1 ra1 le5 ji2",gastroenterology:"gai1 si1 cou1 en1 te5 ra1 le5 ji2",endocrinology:"en1 de5 ke1 li2 na1 le5 ji2",hematology:"hi1 me5 ta1 le5 ji2",rheumatology:"ru1 me5 ta1 le5 ji2",pulmonology:"pu1 er3 me5 na1 le5 ji2",infectious:"yin1 fei1 ke5 she5 si5",allergy:"ai1 le5 ji2",immunology:"yi1 miu1 na1 le5 ji2",genetics:"ji1 nei1 ti2 ke5 si5",epidemiology:"ai1 pi1 di1 mi2 o1 le5 ji2",biostatistics:"bai1 ou1 si1 te5 ti1 si1 ti2 ke5 si5",pharmacology:"fa1 me5 ka1 le5 ji2",toxicology:"ta1 ke5 xi1 ka1 le5 ji2",anatomy:"e5 nai1 te5 mi2",physiology:"fi1 zi2 o1 le5 ji2",biochemistry:"bai1 ou1 kei1 mi2 si5 ci1",molecular:"me5 lei1 kiu1 le5",cellular:"sai1 liu1 le5",tissue:"ti1 xiu1",organ:"o1 gen5",system:"xi1 si5 ten5",systems:"xi1 si5 ten5 zi5",function2:"fan1 ke5 shen5",dysfunction:"di1 si5 fan1 ke5 shen5",failure:"fei1 liu1 er3",insufficiency:"yin1 se5 fi1 shen5 xi1",deficiency:"di2 fi1 shen5 xi1",excess:"yi1 ke5 sei1 si5",abnormal:"ai1 bu1 na1 mo5",abnormality:"ai1 bu1 na1 mai1 li2 ti2",lesion:"li1 zhen5",mass2:"mai1 si5",nodule:"na1 jiu1 ou3",cyst:"xi1 si1 te5",abscess:"ai1 bu1 sei1 si5",ulcer:"a1 ou3 se5",erosion:"yi1 lou1 zhen5",stenosis:"si1 ti2 nou1 xi1 si5",obstruction:"o1 bu1 si1 zua1 ke5 shen5",perforation:"po1 fe5 rei1 shen5",rupture:"ra1 pu1 qie5",fracture:"fu1 rai1 ke5 qie5",dislocation:"di1 si5 lou1 kei1 shen5",sprain:"si1 pu1 rei1 en1",strain:"si1 cei1 en1",contusion:"ken1 tu1 zhen5",laceration:"lai1 se5 rei1 shen5",burn:"bo1 en1",wound:"wu1 en1 de5",scar:"si1 ka1",edema:"yi1 di1 me5",effusion:"yi1 fiu1 zhen5",ascites:"e5 sai1 ti1 zi5",jaundice:"zhuo1 en1 di1 si5",cyanosis:"sai1 e5 nou1 xi1 si5",pallor:"pai1 le5",flushing:"fu1 la1 xin1",sweating:"si1 wei1 tin1",chills:"qi1 ou3 zi5",rigor:"ri1 ge5",fatigue:"fe5 ti1 ge5",weakness:"wei1 ke5 ni1 si5",dizziness:"di1 zi2 ni1 si5",vertigo:"wo1 ti2 gou1",syncope:"xin1 ke5 pi1",seizure:"xi1 zhe5",coma:"kou1 me5",confusion:"ken1 fiu1 zhen5",delirium:"di2 li1 ri5 e5 mu3",dementia:"di2 men1 she5",amnesia:"ai1 mu3 ni1 zhe5",aphasia:"e5 fei1 zhe5",dysphagia:"di1 si5 fei1 zhe5",dyspnea:"di1 si5 pu1 ni1 e5",orthopnea:"o1 so1 pu1 ni1 e5",hemoptysis:"hi1 ma1 pu1 ti2 xi1 si5",hematemesis:"hi1 mai1 ti2 mi2 xi1 si5",melena:"mi2 li1 ne5",diarrhea:"dai1 e5 ri1 e5",constipation:"ken1 si1 ti2 pei1 shen5",vomiting:"wa1 mi2 tin1",nausea:"nao1 zi5 e5",anorexia:"ai1 ne5 rei1 ke5 xi1 e5",dysuria:"di1 si5 you1 ri5 e5",hematuria:"hi1 me5 tu1 ri5 e5",polyuria:"pa1 li2 you1 ri5 e5",oliguria:"o1 li2 giu1 ri5 e5",anuria:"ai1 niu1 ri5 e5",nocturia:"na1 ke5 tu1 ri5 e5",incontinence:"yin1 kan1 ti2 nen5 si5",retention:"ri2 ten1 shen5",prolapse:"pu1 lou1 lai1 pu1 si5",hernia:"ho1 ni2 e5",fistula:"fi1 si5 tu1 le5",sinus:"sai1 ne5 si5",polyp:"pa1 li2 pu3",adenoma:"ai1 di2 nou1 me5",carcinoma:"ka1 xi1 nou1 me5",sarcoma:"sa1 kou1 me5",melanoma:"mei1 le5 nou1 me5",lymphoma:"lin1 fou1 me5",leukemia:"lu1 ki1 mi2 e5",myeloma:"mai1 e5 lou1 me5",glioma:"ge1 lai1 ou1 me5",meningioma:"mi2 nin1 ji2 ou1 me5",neuroblastoma:"niu1 lou1 bu1 lai1 si5 tou1 me5",hepatoma:"hai1 pe5 tou1 me5",cholangiocarcinoma:"ke1 lan1 ji2 ou1 ka1 xi1 nou1 me5",adenocarcinoma:"ai1 di2 nou1 ka1 xi1 nou1 me5",squamous:"si1 kui1 me5 si5",basal:"bei1 so5",transitional:"cuan1 zi1 zhe5 no5",invasive:"yin1 wei1 xi1 fu5",metastatic:"mei1 te5 si1 tai1 ti2 ke5",metastasis:"mei1 tai1 si5 te5 xi1 si5",recurrence:"ri2 ko1 ren5 si5",relapse:"ri2 lai1 pu1 si5",remission:"ri2 mi1 shen5",progression:"pu1 ge1 lei1 shen5",stable:"si1 tei1 bo5",responsive:"ri2 si1 pan1 xi1 fu5",resistant:"ri2 zi1 si5 ten5 te5",sensitive:"sen1 si1 ti2 fu5",tolerant:"ta1 le5 ren5 te5",dependent:"di2 pen1 den5 te5",addiction:"e5 di1 ke5 shen5",withdrawal:"wei1 zuo1 ou3",overdose:"ou1 wo5 dou1 si5",poisoning:"pou1 zen5 nin1",toxicity:"ta1 ke5 xi1 xi1 ti2",allergic:"e5 lo1 ji2 ke5",anaphylaxis:"ai1 ne5 fi1 lai1 ke5 xi1 si5",shock:"xiao1 ke5",sepsis:"sei1 pu1 xi1 si5",septic:"sei1 pu1 ti2 ke5",bacteremia:"bai1 ti1 ri1 mi2 e5",viremia:"wai1 ri1 mi2 e5",fungemia:"fan1 ji1 mi2 e5",parasite:"pai1 ra1 sai1 te5",malaria:"me5 lei1 ri5 e5",tuberculosis:"tu1 bo1 kiu1 lou1 xi1 si5",syphilis:"xi1 fi1 li2 si5",gonorrhea:"ga1 ne5 ri1 e5",chlamydia:"ke1 la1 mi2 di2 e5",herpes:"ho1 pi1 zi5",zoster:"za1 si5 te5",measles:"mi1 zo5 zi5",rubella:"ru1 bei1 le5",mumps:"man1 pu1 si5",varicella:"wai1 ri5 sei1 le5",pertussis:"po1 ta1 xi1 si5",diphtheria:"di1 fi1 si1 ri5 e5",tetanus:"tei1 te5 ne5 si5",rabies:"rei1 bi1 zi5",anthrax:"an1 si1 rai1 ke5 si5",cholera:"ka1 le5 re5",typhoid:"tai1 fou1 de5",dengue:"den1 gi1",zika:"zi1 ke5",ebola:"yi1 bo1 le5",influenza:"yin1 fu1 lu1 en1 ze5",coronavirus:"ke1 lou1 ne5 wai1 re5 si5",covid:"kou1 wei1 de5",sars:"sa1 si5",mers:"mo1 si5",hiv:"ai1 chi4 ai4 wei1",aids:"ei1 zi5",hpv:"ai4 chi4 pi1 wei1",hbv:"ai4 chi4 bi1 wei1",hcv:"ai4 chi4 xi1 wei1"};
const EN_ABBREV=new Set(["egfr","anca","mri","ct","ecg","ekg","icu","ccu","nicu","picu","er","or","iv","im","po","prn","bid","tid","qid","qd","hs","ac","pc","wbc","rbc","hgb","hct","plt","alt","ast","alp","ggt","bun","cr","na","k","cl","ca","mg","ph","po2","pco2","spo2","bp","hr","rr","bmi","bsa","gfr","ckd","aki","copd","chf","cad","mi","pci","cabg","dvt","pe","uti","uri","gerd","ibs","ibd","ra","sle","dm","htn","hld","af","vf","vt","svt","av","bbb","st","tsh","t3","t4","psa","cea","afp","hcg","crp","esr","ldh","ck","ctni","bnp","inr","pt","aptt","dna","rna","pcr","elisa","hbsag","hbeag","anti","igg","igm","iga","ige","cd4","cd8","nk","hla","abo","rh","ivf","iud","ocp","hrt","ppi","acei","arb","ccb","nsaid","ssri","snri","tca","maoi","gaba","nmda","vegf","egfr2","her2","pd1","pdl1","ctla4","car","tcr","bcr","mhc","tnf","il1","il6","il10","ifn","csf","epo","tpo","gcsf","gmcsf","who","cdc","fda","ema","nih","nice","aha","acc","esc","asco","esmo","nccn","uptodate","pubmed","doi","issn","isbn","url","pdf","html","xml","json","api","sdk","ai","ml","dl","nlp","cv","gpu","cpu","ram","usb","wifi","gps","nfc","led","lcd","oled","vr","ar","mr","xr","iot","saas","paas","iaas","ceo","cto","cfo","coo","vp","hr2","pr","qa","qc","rd","it","ip","id","qr","sms","mms","sim","lte","usb2"]);

let EN_FALLBACK=[];
const INITIALS = ["b","p","m","f","d","t","n","l","g","k","h","j","q","x","zh","ch","sh","r","z","c","s"];
const FINALS = ["a","o","e","i","u","v","ai","ei","ui","ao","ou","iu","ie","ve","er","an","en","in","un","vn","van","ang","eng","ing","ong","ia","iao","ian","iang","iong","ua","uai","uan","uang","ueng","uo","ir","iz"];
const FINAL_SET = new Set(FINALS);
const ZERO = {yi:"i",ya:"ia",yao:"iao",ye:"ie",you:"iu",yan:"ian",yin:"in",yang:"iang",ying:"ing",yong:"iong",
wu:"u",wa:"ua",wo:"uo",wai:"uai",wei:"ui",wan:"uan",wen:"un",wang:"uang",weng:"ueng",
yu:"v",yue:"ve",yuan:"van",yun:"vn",a:"a",ai:"ai",an:"an",ang:"ang",ao:"ao",
e:"e",ei:"ei",en:"en",eng:"eng",er:"er",o:"o",ou:"ou"};
function splitSyllable(syllable){
const s = syllable.replace(/ü/g,"v").replace(/u:/g,"v");
if (ZERO[s]) return [null, ZERO[s]];
for (const initial of ["zh","ch","sh"]){
if (s.startsWith(initial)){
const rest = s.slice(initial.length);
return [initial, rest==="i"? "ir": rest];
}
}
if (s && "bpmfdtnlgkhjqxrzcs".includes(s[0])){
const initial = s[0]; let rest = s.slice(1);
if ("zcs".includes(initial) && rest==="i") return [initial,"iz"];
if ("jqx".includes(initial)) rest = {u:"v",ue:"ve",uan:"van",un:"vn"}[rest] || rest;
return [initial, rest];
}
return [null, s];
}
const DIGITS = "零一二三四五六七八九";
const SMALL_UNITS = ["","十","百","千"], BIG_UNITS = ["","万","亿","万亿"];
function readGroup(n){
let out="", zero=false;
for (let i=0;i<4;i++){
const unit = SMALL_UNITS[3-i];
const d = Math.floor(n / 10**(3-i)) % 10;
if (d===0){ zero = out.length>0; continue;}
if (zero){ out += "零"; zero=false;}
if (!(d===1 && unit==="十" &&!out))
out += (d===2 && (unit==="百"||unit==="千"))? "两": DIGITS[d];
out += unit;
}
return out;
}
function readNumber(n){
n = parseInt(n,10);
if (n===0) return "零";
if (n<0) return "负"+readNumber(-n);
const groups=[];
while (n){ groups.push(n%10000); n=Math.floor(n/10000);}
let out="";
for (let i=groups.length-1;i>=0;i--){
const g=groups[i];
if (g===0){
if (out &&!out.endsWith("零") && groups.slice(0,i).some(x=>x)) out+="零";
continue;
}
if (out && g<1000 &&!out.endsWith("零")) out+="零";
out += readGroup(g) + BIG_UNITS[i];
}
return out;
}
function readDecimal(text){
const [whole, frac] = text.split(".");
let out = (whole!=="" && whole!=="-")? readNumber(parseInt(whole,10)): "零";
if (whole.startsWith("-")) out = "负"+out;
if (frac) out += "点" + [...frac].map(c=>DIGITS[+c]).join("");
return out;
}
const readDigits = text => [...text].filter(c=>/\d/.test(c)).map(c=>DIGITS[+c]).join("");
const UNITS = [["mmol/L","毫摩尔每升"],["μmol/L","微摩尔每升"],["umol/L","微摩尔每升"],
["g/L","克每升"],["U/L","单位每升"],["ng/ml","纳克每毫升"],["mmHg","毫米汞柱"],
["kPa","千帕"],["mg","毫克"],["mcg","微克"],["μg","微克"],["ug","微克"],["kg","千克"],
["ml","毫升"],["mL","毫升"],["cm","厘米"],["mm","毫米"],["km","千米"],["IU","国际单位"],
["℃","摄氏度"],["°C","摄氏度"],["g","克"],["L","升"],["m","米"]];
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function normalize(text){
let t = text;
for (const [a,b] of [["％","%"],["：",":"],["／","/"],["－","-"],["～","~"],["≥","大于等于"],
["≤","小于等于"],["＞","大于"],["＜","小于"],["×","乘"],["＋","加"]])
t = t.split(a).join(b);
t = t.replace(/\bCOVID\b/g,"新冠").replace(/\bSARS\b/g,"萨斯");
t = t.replace(/(\d{4})年(\d{1,2})月(\d{1,2})日/g,(_,a,b,c)=>`${readDigits(a)}年${readNumber(b)}月${readNumber(c)}日`);
t = t.replace(/(\d{4})-(\d{1,2})-(\d{1,2})/g,(_,a,b,c)=>`${readDigits(a)}年${readNumber(b)}月${readNumber(c)}日`);
t = t.replace(/(\d{4})年/g,(_,a)=>`${readDigits(a)}年`);
t = t.replace(/(\d{1,2}):(\d{2})/g,(_,a,b)=>`${readNumber(a)}点`+(b==="00"?"":readNumber(b)+"分"));
t = t.replace(/(\d+(?:\.\d+)?)(?:×|乘|x)10\^(-?\d+)/g,(_,a,b)=>readDecimal(a)+"乘十的"+readNumber(parseInt(b,10))+"次方");
t = t.split("/L").join("每升").replace(/\^/g,"");
t = t.replace(/(\d+(?:\.\d+)?)%/g,(_,a)=>"百分之"+readDecimal(a));
t = t.replace(/(\d+)\/(\d+)/g,(_,a,b)=>{
a=+a; b=+b;
return (a>=40 && b>=40)? `${readNumber(a)}比${readNumber(b)}`: `${readNumber(b)}分之${readNumber(a)}`;
});
t = t.replace(/(\d+(?:\.\d+)?)\s*[-~]\s*(\d+(?:\.\d+)?)/g,(_,a,b)=>`${readDecimal(a)}到${readDecimal(b)}`);
for (const [unit,spoken] of UNITS)
t = t.replace(new RegExp(`(\\d+(?:\\.\\d+)?)\\s*${escRe(unit)}(?![A-Za-z])`,"g"),(_,a)=>readDecimal(a)+spoken);
t = t.replace(/\d+\.\d+/g,m=>readDecimal(m));
t = t.replace(/\d{7,}/g,m=>readDigits(m));
t = t.replace(/\d+/g,m=>readNumber(parseInt(m,10)));
for (const [unit,spoken] of UNITS)
if (unit.length>1) t = t.split(unit).join(spoken);
t = t.replace(/(?<![十百千万亿])二(?=[个片粒瓶盒支根条张把台辆件套双对天年月])/g,"两");
t = t.replace(/[A-Za-z]+/g,m=>"\x01"+m+"\x02");
return t.replace(/ /g,"").replace(/　/g,"");
}
const WORD_SCORE = {};
for (const w in FRONTEND_DATA.overrides) WORD_SCORE[w]=2.0;
for (const w of FRONTEND_DATA.medical) WORD_SCORE[w]=Math.max(WORD_SCORE[w]||0,2.0);
for (const w of FRONTEND_DATA.common) WORD_SCORE[w]=3.0;
const MAX_WORD = Math.max(...Object.keys(WORD_SCORE).map(w=>w.length));
function segment(text){
const n=text.length, best=new Array(n+1);
best[n]=[0,n];
for (let i=n-1;i>=0;i--){
if (text[i]==="\x01"){
const j=text.indexOf("\x02",i)+1;
best[i]=[best[j][0]+2.0,j]; continue;
}
let cand=[best[i+1][0], i+1];
for (let size=2; size<=Math.min(MAX_WORD,n-i); size++){
const word=text.slice(i,i+size);
if (word in WORD_SCORE){
const score=best[i+size][0]+WORD_SCORE[word];
if (score>cand[0] || (score===cand[0] && size>cand[1]-i)) cand=[score,i+size];
}
}
best[i]=cand;
}
const words=[]; let i=0;
while (i<n){ const j=best[i][1]; words.push(text.slice(i,j)); i=j;}
return words;
}
const CHAR_MAP = new Map();
for (let i=0;i<FRONTEND_DATA.chars.length;i++)
CHAR_MAP.set(FRONTEND_DATA.chars[i], FRONTEND_DATA.syllables[FRONTEND_DATA.codes.charCodeAt(i)-0x100]);
function parseSyl(syl){
return /\d$/.test(syl)? [syl.slice(0,-1), +syl.slice(-1)]: [syl,5];
}
function enLetterSyllables(raw){
const out=[];
for (const ch of raw.toUpperCase())
for (const syl of FRONTEND_DATA.letters[ch]) out.push(parseSyl(syl));
return out;
}
function enFallbackSyllables(raw){
EN_FALLBACK.push(raw);
let w=raw.toLowerCase().replace(/ph/g,"f").replace(/ck/g,"k").replace(/qu/g,"kw")
 .replace(/x/g,"ks").replace(/c(?=[eiy])/g,"s").replace(/c/g,"k").replace(/g(?=[eiy])/g,"j")
 .replace(/tion/g,"shen").replace(/sion/g,"zhen").replace(/ture/g,"qer").replace(/ous$/,"es")
 .replace(/e$/,"");
const VOWEL={a:"a",e:"ei",i:"ai",o:"ou",u:"iu",y:"ai"};
const INIT={b:"b",p:"p",m:"m",f:"f",d:"d",t:"t",n:"n",l:"l",g:"g",k:"k",h:"h",j:"j",q:"q",r:"r",z:"z",s:"s",w:"w",v:"w"};
const out=[]; let i=0;
while(i<w.length){
let init="";
if(w.startsWith("sh",i)){init="sh";i+=2;}
else if(w.startsWith("ch",i)){init="q";i+=2;}
else if(w.startsWith("th",i)){init="s";i+=2;}
else if(w.startsWith("zh",i)){init="zh";i+=2;}
else if(!"aeiouy".includes(w[i])){ init=INIT[w[i]]||""; i++; }
let final="";
if(i<w.length&&"aeiouy".includes(w[i])){
const v=w[i]; const v2=w[i+1]||"";
if(v==="a"&&v2==="i"){final="ei";i+=2;}
else if(v==="e"&&v2==="a"){final="i";i+=2;}
else if(v==="o"&&v2==="o"){final="u";i+=2;}
else if(v==="o"&&v2==="u"){final="ao";i+=2;}
else if(v==="a"&&v2==="u"){final="o";i+=2;}
else {final=VOWEL[v];i++;}
} else final="e";
let coda="";
if(w.startsWith("ng",i)){coda="ng";i+=2;}
else if(w[i]==="n"&&!"aeiouy".includes(w[i+1]||" ")){coda="n";i++;}
else if(w[i]==="m"&&!"aeiouy".includes(w[i+1]||" ")){coda="n";i++;}
let syl;
if(init==="w") syl=(final==="a"?"wa":final==="ei"?"wei":final==="ai"?"wai":final==="ou"?"wo":final==="un"?"wen":final==="ang"?"wang":final==="eng"?"weng":"wu");
else if(init) syl=init+final;
else syl=final==="ai"?"ai":final==="ei"?"ei":final==="ou"?"ou":final==="iu"?"you":final;
if(coda==="ng") syl=syl.replace(/(a|ei|ai|ou|iu|i|u|o)$/,m=>({a:"ang",ei:"eng",ai:"ing",ou:"ong",iu:"iong",i:"ing",u:"ong",o:"ong"}[m]));
else if(coda==="n") syl=syl.replace(/(a|ei|ai|ou|iu|i|u|o)$/,m=>({a:"an",ei:"en",ai:"in",ou:"un",iu:"un",i:"in",u:"un",o:"en"}[m]));
out.push(parseSyl(syl+"1"));
}
return out.length?out:enLetterSyllables(raw);
}
function enWordSyllables(raw){
const lower=raw.toLowerCase();
const allCaps=raw===raw.toUpperCase()&&/[A-Z]/.test(raw);
const mixedCaps=/[a-z]/.test(raw)&&/[A-Z]/.test(raw.slice(1));
const asWord=["aids","covid","sars","mers"].includes(lower);
if(asWord&&EN_WORDS[lower]) return EN_WORDS[lower].split(" ").map(parseSyl);
if(EN_ABBREV.has(lower)) return enLetterSyllables(raw);
if(mixedCaps) return enLetterSyllables(raw);
if(allCaps&&raw.length<=6) return enLetterSyllables(raw);
if(EN_WORDS[lower]) return EN_WORDS[lower].split(" ").map(parseSyl);
if(allCaps) return enLetterSyllables(raw);
if(raw.length<=2) return enLetterSyllables(raw);
return enFallbackSyllables(raw);
}
function wordSyllables(word){
if (word.startsWith("\x01")){
return enWordSyllables(word.slice(1,-1));
}
if (FRONTEND_DATA.overrides[word])
return FRONTEND_DATA.overrides[word].split(" ").map(parseSyl);
const out=[];
for (const ch of word){
const syl=CHAR_MAP.get(ch);
if (syl) out.push(parseSyl(syl));
}
return out;
}
function applySandhi(syllables, chars, groups){
const tones=syllables.map(s=>s[1]);
for (let i=0;i<chars.length;i++){
if (i+1>=tones.length) break;
const ch=chars[i];
if ((ch==="一"||ch==="不") &&!(ch==="一" && i>0 && chars[i-1]==="第"))
tones[i] = tones[i+1]===4? 2: 4;
}
const breaks=new Set();
for (const [start,end,wordLen] of groups)
if (wordLen>=2){ breaks.add(start); breaks.add(end);}
let i=0;
while (i<tones.length){
if (tones[i]===3){
let j=i;
while (j<tones.length && tones[j]===3 && (j===i ||!breaks.has(j))) j++;
for (let k=i;k<j-1;k++) if (chars[k]!=="点") tones[k]=2;
i=j;
} else i++;
}
return syllables.map((s,idx)=>[s[0],tones[idx]]);
}
const CLAUSE_PUNCT={"，":"_",",":"_","、":"_","；":"_",";":"_","：":"_",":":"_","。":"_",".":"_","？":"?","?":"?","！":"!","!":"!"};
const DROP=new Set("《》〈〉「」『』()（）[]“”‘’\"'·…—-~");
function readSentence(text){
const normalized=normalize(text);
const clauses=[]; let buf="";
for (const ch of normalized){
if (CLAUSE_PUNCT[ch]){ clauses.push([buf,CLAUSE_PUNCT[ch]]); buf="";}
else if (DROP.has(ch)) continue;
else buf+=ch;
}
if (buf) clauses.push([buf,null]);
const symbols=["<bos>"], pitch=[0];
let said=false;
for (const [clause,mark] of clauses){
const words=segment(clause);
let syllables=[], chars=[], boundaries=[], groups=[];
for (const word of words){
let syls;
if (word.startsWith("\x01")){
syls=wordSyllables(word);
syllables.push(...syls); chars.push(...Array(syls.length).fill(null));
} else if ([...word].every(c=>c>="\u4e00"&&c<="\u9fff")){
syls=wordSyllables(word);
syllables.push(...syls);
chars.push(...[...word].slice(0,syls.length));
while (chars.length<syllables.length) chars.push(null);
} else continue;
groups.push([syllables.length-syls.length, syllables.length,
word.startsWith("\x01")?1:word.length]);
if (word.length>=2 || word.startsWith("\x01")) boundaries.push(syllables.length);
}
syllables=applySandhi(syllables,chars,groups);
const boundarySet=new Set(boundaries.slice(0,-1));
syllables.forEach(([syl,tone],idx)=>{
const [initial,final]=splitSyllable(syl);
if (!FINAL_SET.has(final)) return;
if (boundarySet.has(idx) && !["<bos>","<sp>","_","?","!"].includes(symbols[symbols.length-1])){
symbols.push("<sp>"); pitch.push(0);
}
if (initial){ symbols.push(initial); pitch.push(0);}
symbols.push(final); pitch.push(tone); said=true;
});
if (mark && !["<bos>","_","?","!"].includes(symbols[symbols.length-1])){
symbols.push(mark); pitch.push(0);
}
}
if (!said) return null;
symbols.push("<eos>"); pitch.push(0);
return [symbols,pitch];
}
const SYMBOLS=["<pad>","<bos>","<eos>","<sp>","<unk>","_","?","!",...INITIALS,...FINALS];
const SYMBOL_TO_ID={}; SYMBOLS.forEach((s,i)=>SYMBOL_TO_ID[s]=i);
function splitSentences(text){
// 简化版 sentences()：按句末标点切，保留标点
const parts=[];
for (const line of text.split(/[\r\n]+/)){
let cur="";
for (const ch of line){
cur+=ch;
if ("。．！？!?…".includes(ch)){ parts.push(cur); cur="";}
}
if (cur.trim()) parts.push(cur);
}
return parts.map(p=>p.trim()).filter(p=>/[0-9A-Za-z\u4e00-\u9fff]/.test(p));
}
if (typeof module!=="undefined") module.exports={readSentence,splitSentences,SYMBOL_TO_ID,normalize,segment,enWordSyllables,get EN_FALLBACK(){return EN_FALLBACK;}};
