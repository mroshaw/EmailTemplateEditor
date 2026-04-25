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
%>


<% eval(xtk.javascript.load("ssg:wireframeCM.js").data); %>
<% eval(xtk.javascript.load("ssg:wireframeBlockVersions.js").data); %>


<%
var htmlReplaced='';
//var query = getWireframeBlocks(content.@id);

var insideSecondTableVar=0;
var counter = 0;
//var totalCount = query.wireframeBlockRanking.length();

%>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<!--[if !mso]><!--><meta http-equiv="X-UA-Compatible" content="IE=edge" /><!--<![endif]-->
<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<title><%=content.@htmlTitle%></title>

<style type="text/css">
  *{-webkit-font-smoothing:antialiased}
  body{Margin:0;padding:0;min-width:100%;background-color:#fff;font-family:Arial,sans-serif;-webkit-font-smoothing:antialiased}
  table{border-spacing:0;color:#222;font-family:Arial,sans-serif;border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0}
  img {display:block; height: auto; line-height:100%; border:none; text-decoration:none; -ms-interpolation-mode:bicubic;}
  ul{padding-inline-start:unset;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:20px;color:#000001;padding:0;margin:0}
  li{padding-bottom:10px}
  .wrapper{width:100%;table-layout:fixed;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
  .webkit{max-width:640px}
  .outer{Margin:0 auto;width:100%;max-width:640px}
  .two-column{text-align:center;font-size:0}
  .two-column .column270{width:100%;max-width:270px;display:inline-block;vertical-align:top}
  .two-column .column250{width:100%;max-width:250px;display:inline-block;vertical-align:top}
  .three-column{text-align:center;font-size:0}
  .three-column .column180{width:100%;max-width:180px;display:inline-block;vertical-align:top}
  .pad-left25{padding-left:25px !important}
  .pad-left10{padding-left:10px !important}
  .pad-botMargin{padding-bottom:20px !important}a[x-apple-data-detectors]{color:inherit !important;text-decoration:none !important;font-size:inherit !important;font-family:inherit !important;font-weight:inherit !important;line-height:inherit !important}
  .pad-topMargin{padding-top:40px !important}
  .copyFormat1{text-decoration:none !important;font-size:34px;font-family:Arial,Helvetica,sans-serif;font-weight:700;line-height:normal}
  .copyFormat2{text-decoration:none !important;font-size:22px;font-family:Arial,Helvetica,sans-serif;font-weight:700;line-height:normal}
  .copyFormat3{font-size:22px;padding:0 22px;line-height:1.2em}
  .breakActive{display:none !important}
  .containerWidth{width:100% !important}
  .containerWidth2{width:82% !important;max-width:500px !important} th{font-weight: normal;}
  .desktoponly{padding:0; margin:0;}
  .mobileonly{display:none; max-height:0; overflow:hidden; mso-hide:all;}
</style>
<style type="text/css">
@media only screen and (max-width:639px){
  .mobileOn{display:block !important;height:auto !important;width:100% !important;max-height:inherit !important} .hide{display:none !important} .show{display:block !important;overflow:visible !important;float:none !important;width:100% !important;height:auto !important;max-height:none !important} .pad-botMargin{padding-bottom:0 !important} .pad-topMargin{padding-top:20px !important} .fluid{width:100% !important;height:auto !important;display:table !important} .img-mob{width:100% !important;height:auto !important} .height-auto{height:auto !important} .w95pc{width:95% !important} .w90pc{width:94% !important} .w85pc{width:85% !important} .w80pc{width:80% !important} .w81pc{width:81% !important} .w74pc{width:74% !important} .w73pc{width:73% !important} .w70pc{width:70% !important} .w62pc{width:62% !important} .w50pc{width:50% !important} .w40pc{width:40% !important} .w25pc{width:25% !important} .w12pc{width:12% !important} .w7pc{width:7% !important} .w5pc{width:5% !important} .pad-left25{padding-left:0 !important} .pad-left10{padding-left:0 !important} .pad-top20{padding-top:20px !important} .pad-top10{padding-top:10px !important} .pad-top0{padding-top:0 !important} .pad-bottom20{padding-bottom:20px !important} .pad-bottom30{padding-bottom:30px !important} .pad-topbottom20{padding-top:20px !important;padding-bottom:20px !important} .pad-0{padding:0 !important} .a-center{text-align:center !important} .text-left{text-align:left !important} .border-bot{border-bottom:#ccc 1px solid !important} .center{margin:0 auto !important} .column250,.column270{width:100% !important;height:auto !important;max-width:none !important;display:table !important} .wf{width:100% !important} .db{display:block !important} .w260{width:260px !important} .bgswap{width:100% !important;height:auto !important;background-size:cover !important;background-repeat:no-repeat !important;background-position:center top !important} .pt30{padding-top:30px !important} .pt20{padding-top:20px !important} .pt10{padding-top:10px !important} .ptb15{padding-top:15px !important;padding-bottom:15px !important} .pb20{padding-bottom:20px !important} .h20{height:20px !important} .copyFormat1{font-size:28px} .copyFormat2{font-size:20px} .copyFormat3{font-size:20px;padding:0 12px;line-height:1.2em} .breakActive{display:block !important} .containerWidth{width:81% !important} .three-column .column180{max-width:100% !important} .pl0{padding-left:0 !important} .pr0{padding-right:0 !important} .ha{height: auto !important;} .desktoponly {display: none !important} .mobileonly {display:block !important; max-height:none !important; overflow:visible !important} .shadowmob {height: 8px !important; line-height: 8px !important; font-size: 8px !important} .w20px {width: 20px !important}
  }
</style>
<style type="text/css">
@media only screen and (max-width:330px){
  .w220{width:220px !important} .copyFormat1{font-size:22px} .copyFormat2{font-size:18px} .copyFormat3{font-size:13px;padding:0;line-height:1.2em} .breakActive{display:block !important} .containerWidth{width:81% !important} .h40{height:40px !important}
  }
</style>
<style type="text/css">
  @media screen yahoo{table{table-layout: fixed;} table table {table-layout: auto;}}
  #MessageViewBody, #MessageWebViewDiv {min-width:100vw; margin:0 !important; zoom:1 !important}
</style>
<!--[if (gte mso 9)|(IE)]><style type="text/css">
  table {border-collapse: collapse  !important;}
  li {text-align:-webkit-match-parent; display:list-item;text-indent: -1em;}
</style><![endif]-->
<!--[if gte mso 9]><style type="text/css">
  table { border-collapse: collapse; border-spacing: 0; }
  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
</style><![endif]-->
<!--[if gte mso 15]><style type="text/css">
  tr { font-size:0px; line-height:0px; border-collapse: collapse; }
</style><![endif]-->
<!--[if gte mso 9]><xml>
  <o:OfficeDocumentSettings>
  <o:AllowPNG/>
  <o:PixelsPerInch>96</o:PixelsPerInch>
  </o:OfficeDocumentSettings>
</xml><![endif]-->
</head>
<body style="Margin:0;padding-top:0;padding-bottom:0;padding-right:0;padding-left:0;min-width:100%;background-color:#f3f3f3;">
<center class="wrapper" style="width:100%;table-layout:fixed;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;background-color:#f3f3f3;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color:#f3f3f3;" bgcolor="#f3f3f3"><tr><td width="100%"><div class="webkit" style="max-width:600px;Margin:0 auto;">
<!-- POD CONTAINER MODULE START --><!--[if (gte mso 9)|(IE)]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0" style="width:600px; border-spacing:0;" ><tr><td style="padding-top:0;padding-bottom:0;padding-right:0;padding-left:0;" ><![endif]--><table role="presentation" class="outer" align="center" cellpadding="0" cellspacing="0" border="0" style="border-spacing:0;Margin:0 auto;width:100%;max-width:600px;" bgcolor="#f3f3f3"><tr><td valign="top" style="padding-top:0;padding-bottom:0;padding-right:0;padding-left:0;overflow: hidden;">

                      <%//For Starts
                        var closedSecondTable=0;
                        var counter=0;
                      for each (var wfb in content.blocks)
                      {
                          htmlReplaced=ssg_wireframeBlockVersions_getBlockHTMLContent(wfb,0);
                              htmlReplaced = htmlReplaced.toString().replace(/&#39;/g,"'");


                            if(wfb.@segment=='' || wfb.@segment==undefined ){
                              %>
                              <%==htmlReplaced %>

                           <%}else{%>
                          <%=perso('if('+wfb.@segment+'){')%>
                            <%==htmlReplaced %>
                          <%=perso('}')%>

                       <%}

                          }
                      //For Ends
%>


</td></tr></table>
<!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]--><!-- POD CONTAINER MODULE END -->
</div></td></tr></table></center>
</body>
</html>