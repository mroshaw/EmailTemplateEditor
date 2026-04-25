<%
function perso(strPerso) {
 var strStart = '<' + '%';
 var strEnd = '%' + '>';
 return strStart + strPerso + strEnd;
}
var begin = '&lt;' + '%';
var end = '%' + '&gt;';
function bloc(strPerso)
{
  var strStart = '<' + '%' + '@ include view="';
  var strEnd = '" %' + '>';
  return strStart + strPerso + strEnd;
}
eval(xtk.javascript.load("ssg:emailWIreframeCM.js").data);
var moduleCode='';
var stringQ =  new RegExp("\"","g");
var string =  new RegExp("<","g");
var string2 = new RegExp(">","g");
var string3 = new RegExp("&nbsp;","g");
var string4= new RegExp("&","g");
var ctx="htmlTitle=\""+content.@htmlTitle.toString().replace(stringQ,"'").replace(string4,"&amp;").replace(string,"&lt;").replace(string2,"&gt;").replace(string3,"&lt;br&gt;")+"\" hiddenPreheader=\""+content.@hiddenPreheader.toString().replace(stringQ,"'").replace(string4,"&amp;").replace(string,"&lt;").replace(string2,"&gt;").replace(string3,"&lt;br&gt;")+"\" googleAnnotations=\""+content.googleAnnotations.toString().replace(stringQ,"'").replace(string4,"&amp;").replace(string,"&lt;").replace(string2,"&gt;").replace(string3,"&lt;br&gt;")+"\"";
var headCode=getContent("M00_HEAD",ctx,"","",0);
var endCode=getContent("M00_END",ctx,"","",0);
var i = 0;
if(content.blocks!=undefined){
    if(content.blocks[0]!=undefined){
      if(content.blocks[0].@label=='Seed Module'){%>
            <%==content.blocks[0].htmlContent%>
    <%}
   }
  }%><%==headCode%><%
for each (var wfb in content.blocks)
{
  if(wfb.@label!='Seed Module'){
    if(wfb.@wireframeBlockID>0 && wfb.@isExistingNewBlock==1)
    {
        wfb.htmlContent=getCtx(wfb);
    }
    moduleCode = getContent(wfb["@wireframeBlockTypeLink-cs"],wfb.htmlContent,"","",0);
  }
if(wfb.@segment!=''){%>                   <%=perso('if('+wfb.@segment+'){')%>
<%==moduleCode %>
                    <%=perso('}')%><%}else{%>
<%==moduleCode%><%}%><%}%><%==endCode%>