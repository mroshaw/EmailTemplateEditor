/**
CONTROL VERSION
V1 - Data-21335 - generate text version change. Use a new customized function removeHtmlTags
CG V2 - Data-22525 - change getCtx function and use escapeXmlStr instead of regular expressions to replace.
CG V2.1 - data-22525 - add a replace in getCtx function for #EMOJI#
CG V3 - data24540-change refreshdeliverycontent to clean the xlmns nodes. Disable ssg_emailETM_GenerateTextVersionEmailETM and web_generateTextVersionEmailETM. Add web_generateHTML_etmObject and web_generateTextVersionEmailETM_etmObject
CG V3.1- DATA-26393 - Change logon and logon escalation methods for non admin users only.
CG V3.2- DATA-26393 - Add replace of rendering function in removeHTMLtags to replace html by text
**/
/**
 * Email Template Manager
 *
 * emailWIreframeCM library
 *
 * Created by: Cristina García Rufes
 */

 loadLibrary("ssg:wireframeBlockVersions.js");
loadLibrary("ssg:utmAutomation");
 /**
  *
  * @param {*} wireframeBlockID
  * @returns publishedVersionID
  *
  * Returns the publishedVersionID of the wireframeBlock
  */
 function ssg_emailWIreframeCM_GetPublishedVersionID(wireframeBlockID)
 {

     var cond="@id="+wireframeBlockID;
       var recpdtl = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlock" operation="getIfExists">
           <select>
             <node expr="@id"/>
             <node expr="@publishedVersionID"/>
           </select>
           <where>
             <condition expr={cond}/>
           </where>
           </queryDef>);

     var recplist= recpdtl.ExecuteQuery();

     return recplist.@publishedVersionID;
 }

 /**
  *
  * @param {*} id
  * @returns xml
  *
  * Returns an XML block called <requiredParameters> with the populated config fields if it's needed for that Block Type
  */
 function ssg_emailWIreframeCM_GetConfigurationFields(id)
 {

     var c = ssg.wireframeBlockTypeLU.load(id);


 var xml = <requiredParameters isNewVI={c.isNewVI} isAddText1Req={c.requiredFieldWireframeBlock.isAddText1Req} isAddText2Req={c.requiredFieldWireframeBlock.isAddText2Req} isAddText3Req={c.requiredFieldWireframeBlock.isAddText3Req}
 isCopyTextReq={c.requiredFieldWireframeBlock.isCopyTextReq} isHeaderTextReq={c.requiredFieldWireframeBlock.isHeaderTextReq} isImgUrlReq={c.requiredFieldWireframeBlock.isImgUrlReq} isCTAReq={c.requiredFieldWireframeBlock.isCTAReq}
 mappingHeaderText={c.requiredFieldWireframeBlock.mappingHeaderText} mappingCopyText={c.requiredFieldWireframeBlock.mappingCopyText} mappingImageURL={c.requiredFieldWireframeBlock.mappingImageURL} mappingAltImage={c.requiredFieldWireframeBlock.mappingAltImage}
 mappingCTAURL={c.requiredFieldWireframeBlock.mappingCTAURL} mappingCTAText={c.requiredFieldWireframeBlock.mappingCTAText} mappingAddText1={c.requiredFieldWireframeBlock.mappingAddText1} mappingAddText2={c.requiredFieldWireframeBlock.mappingAddText2}
 mappingAddText3={c.requiredFieldWireframeBlock.mappingAddText3}>
 <helpText>{c.requiredFieldWireframeBlock.helpText}</helpText>
 <htmlStyle>{c.htmlStyle}</htmlStyle>
 </requiredParameters>;


 return xml;
 }





/**
 *
 * @param {*} wireframeBlockID
 *
 * Adds a new version incease there are no versions for the selected wireframeBlock
 */
 function ssg_emailWIreframeCM_InsertVersionRecord(wireframeBlockID)
 {
     var queryCountVersion = xtk.queryDef.create(
     <queryDef schema="ssg:wireframeBlockVersions" operation="count">
       <where>
          <condition expr={"@wireframeBlockID='"+wireframeBlockID+"'"}/>
       </where>
     </queryDef>
     );
    var resCountVersion = queryCountVersion.ExecuteQuery();
    var countVersion = Number(resCountVersion.@count);

    if (countVersion==0){
      var queryVersion = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockVersions" operation="get">
         <select>
           <node expr="@id"/>
         </select>
         <where>
         </where>
         <orderBy>
           <node expr="@id" sortDesc="true"/>
         </orderBy>
       </queryDef>
       );


      var resVersion = queryVersion.ExecuteQuery();
      var versionID = Number(resVersion.@id)+1;

       var id=ssg.wireframeBlockVersions.create(<wireframeBlockVersions xtkschema="ssg:wireframeBlockVersions" _operation="insert" _key="@wireframeBlockID,@versionStatus" wireframeBlockID={wireframeBlockID} versionStatus="0" versionNum="1"/>);

    }
 }

 //end

 /**
  *
  * @param {*} id
  * @returns version.htmlContent
  *
  * Getting the HTML content of the currently published block
  */
 function ssg_emailWIreframeCM_GetHtmlPublishedVersion(id)
 {

     var c = ssg.wireframeBlock.load(id);
     var version = ssg.wireframeBlockVersions.load(c.publishedVersionID);

     return version.htmlContent;
 }

 /**
  *
  * @returns Current Operator
  *
  * The function returns the operator which is logged in while making any changes
  */
 function ssg_emailWIreframeCM_GetOperatorCS()
 {

     return application.operator.computeString;
 }

/**
 *
 * @param {*} emailWireframe
 * @param {*} newBlock
 * @returns xml with approved = True or False
 *
 * Checking if the blocks is approved or not, and when it got approved, also checks for multiple approvals
 * In case the block has been modified it tells if it has already been approved or waiting for approval
 */
 function ssg_emailWIreframeCM_GetLastApproval(emailWireframe,newBlock)
 {

     var emailW = new XML(emailWireframe);
     var approved;
     var last;
     var result;
     var any=0;
     var emptyDate=new Date();

     // Approved wireframe
     if(newBlock.@approval==1 || newBlock.@approval==true || newBlock.@approval=="true")
     {
         result = <approval approvalLastDate={newBlock.@lastModified} approved="true" toBeUpdated="true"/>;
         return result;
     }

     // More than one approval
     for each (change in emailW.changeHistory)
     {

       any=1;
       if(change.@approval==1 || change.@approval==true || change.@approval=="true")
       {
         approved=change;

       }
       last=change;
     }

     // Not approved
     if(approved==undefined)
     {
      result = <approval approved="false" toBeUpdated="false"/>;
         return result;
     }

     // Changes approved
     if(last.@id==approved.@id)
     {
         result = <approval approvalLastDate={approved.@lastModified} approved="true" toBeUpdated="true"/>;
     }
     // Changed but not approved yet
     else
     {
       result = <approval approvalLastDate={approved.@lastModified} approved="false" toBeUpdated="true"/>;

     }



     return result;
 }


 /**
  *
  * @param {*} emailWireframe
  * @returns Message with states of the blocks, JS template
  *
  * Checking if the BlockType has been updated more recently than the actual block
  * Also checking if the JS template has been udapted/modified, therefore it's different from the current emailWireframe that the template is using
  * If not updates made it return 'Blocks are up to date' message
  */
 function ssg_emailWIreframeCM_CheckForUpdates(emailWireframe)
 {

     var blocktype;
     var message='';
     var listOfChanges='';
     var cond,jstemplate,jst;

     for each(block in emailWireframe.blocks)
     {

       // Get last modified date if entry exists
       if(block.@wireframeBlockTypeID>0)
       {
         blocktype=ssg.wireframeBlockTypeLU.load(block.@wireframeBlockTypeID);
         blocktypeLastModified=formatDate(blocktype.lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");

       }
       else
       {

           cond="@name='"+block["@wireframeBlockTypeLink-cs"]+"'";
            jstemplate = xtk.queryDef.create(
           <queryDef schema="ssg:wireframeBlockTypeLU" operation="get">
               <select>
                 <node expr="@id"/>
                 <node expr="@lastModified"/>
               </select>
               <where>
                 <condition expr={cond}/>
               </where>
               </queryDef>);

           jst= jstemplate.ExecuteQuery();
           blocktypeLastModified=formatDate(jst.@lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");





       }

       blockLastModified=formatDate(block.@lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");




       // If there was a more recent update to the Block type than to the block
       if(blocktypeLastModified>blockLastModified)
       {

           for each(history in blocktype.changeHistory)
           {
             blockHistoryLastModified=formatDate(history.lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");
             if(blockHistoryLastModified>blockLastModified){
              listOfChanges+="<li>"+history.modificationReason+"("+blockHistoryLastModified+")</li>";
             }
           }
           message+="List of changes for block type - " + blocktype.name + "<br><ul>" + listOfChanges+"</ul>";
           listOfChanges="";
       }

     }
     // End for

     // Get JS Template
       cond="@name='emailWIreframeCM.js'";
        jstemplate = xtk.queryDef.create(
       <queryDef schema="xtk:jst" operation="getIfExists">
           <select>
             <node expr="@name"/>
             <node expr="@lastModified"/>
           </select>
           <where>
             <condition expr={cond}/>
           </where>
           </queryDef>);

     jst= jstemplate.ExecuteQuery();

     var jstlastModified = formatDate(jst.@lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");
     var emailWireframeLastModified=formatDate(emailWireframe.@lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");


    // Checks if JS template has been modified more recently than the emailWireframe
    if(jstlastModified>emailWireframeLastModified)
    {


     message+="<ul>Main JS Template [main CSS/Main HTML structure] has been modified. Please update</ul>";
    }

     if(message=='')
     {
       message="Blocks are up to date";
     }

     return message;
 }


 /**
  *
  * @param {*} block
  * @returns
  *
  * Checks if new changes are made to the block tyoe which is not present in the current block
  * Updates current block HTML with the new data if needed
  */
 function ssg_emailWIreframeCM_UpdateHTMLBlocks(block)
 {



     var blocktype;
     var message='';
     var listOfChanges='';
     var html='';
     var lastModified;
     var blockHistoryLastModified;

     var nodeXML=<result lastModified="" changed=""/>;

      // Get last modified date for the block type if entry exists
      if(block.@wireframeBlockTypeID>0)
       {

         blocktype=ssg.wireframeBlockTypeLU.load(block.@wireframeBlockTypeID);
         blocktypeLastModified=formatDate(blocktype.lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");

       }
       else
       {

           cond="@name='"+block["@wireframeBlockTypeLink-cs"]+"'";
            jstemplate = xtk.queryDef.create(
           <queryDef schema="ssg:wireframeBlockTypeLU" operation="get">
               <select>
                 <node expr="@id"/>
                 <node expr="@lastModified"/>
               </select>
               <where>
                 <condition expr={cond}/>
               </where>
               </queryDef>);

           jst= jstemplate.ExecuteQuery();
           blocktypeLastModified=formatDate(jst.@lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");

          blocktype=ssg.wireframeBlockTypeLU.load(jst.@id);



       }



       var blockLastModified=formatDate(block.@lastModified,"%4Y/%2M/%2D %02H:%02N:%02S");

       // If there was a more recent update to the Block type than to the block
       // Update HTML if there are new changes for the block type
       if(blocktypeLastModified>blockLastModified)
       {


                 html = ssg_wireframeBlockVersions_replacementStringHTML(block.@wireframeBlockID,0, blocktype.htmlStyle,blocktype.requiredFieldWireframeBlock.isHeaderTextReq,blocktype.requiredFieldWireframeBlock.mappingHeaderText,block.@headerText,blocktype.requiredFieldWireframeBlock.isCopyTextReq,blocktype.requiredFieldWireframeBlock.mappingCopyText,block.copyText,blocktype.requiredFieldWireframeBlock.isImgUrlReq,blocktype.requiredFieldWireframeBlock.mappingImageURL,block.imageUrl_jst,blocktype.requiredFieldWireframeBlock.mappingAltImage,block.@altImage,blocktype.requiredFieldWireframeBlock.isCTAReq,blocktype.requiredFieldWireframeBlock.mappingCTAURL,block.@CTAURL,blocktype.requiredFieldWireframeBlock.mappingCTAText,block.@CTAText,blocktype.requiredFieldWireframeBlock.isAddText1Req,blocktype.requiredFieldWireframeBlock.mappingAddText1,block.@addText1,blocktype.requiredFieldWireframeBlock.isAddText2Req,blocktype.requiredFieldWireframeBlock.mappingAddText2,block.@addText2,blocktype.requiredFieldWireframeBlock.isAddText3Req,blocktype.requiredFieldWireframeBlock.mappingAddText3,block.@addText3);

                  lastModified=formatDate(new Date(),"%4Y/%2M/%2D %02H:%02N:%02S");

                  nodeXML.appendChild(<html>{html}</html>);
                  nodeXML.@lastModified=lastModified;
                  nodeXML.@changed=1;
       }


     return nodeXML;
 }

/**
  *
  * @param {*} emailWireframe
  * @returns textContent
  *
  * Uses the built in HtmlToText() in order to create the text version of the HTML for each block
  */
 function ssg_emailWIreframeCM_GenerateTextVersion(emailWireframe)
 {
    var regexExp = new RegExp("<.*?>","g");
   var textContent="",testCode="";
   for each (block in emailWireframe.blocks)
   {

      if(emailWireframe.@etmInternalName==undefined)
       {
        htmlContent=block.htmlContent;
       }
       else{
        htmlContent=getContent(block["@wireframeBlockTypeLink-cs"], block.htmlContent,"","", 0)
       }

      try{
        testCode=nms.delivery.HtmlToText(htmlContent.toString().replace("strokeweight=\"2pt\"",""));
       }catch(e)
       {
        testCode="Error getting text version"+"\n";
        testCode+=htmlContent.toString().replace(regexExp,"");
       }


        if (block.@segment!='' && block.@segment!=undefined) {
        textContent += "<% if (" + block.@segment + ") { %>" + "\n" + testCode +"\n" + "<% } %>"+ "\n";
        }else{
        textContent += testCode+"\n";
        }


   }
   return textContent;
 }
 /*NO Longer needed
function ssg_emailETM_GenerateTextVersionEmailETM(emailETM)
{
  var d=nms.delivery.load(emailETM.@etmInternalName);
  return web_generateTextVersionEmailETM(d);
}
function web_generateTextVersionEmailETM(delivery)
{
  var r=new RegExp("view='rendering/html'","g");
  var textContent="";
  textContent+=removeHtmlTags(delivery.content.html.source.toString().replace(r,"view='rendering/txt'"));
  return textContent;
}*/

function web_generateTextVersionEmailETM_etmObject(emailETM)
{
  //get HTML
 c = ncm.publishing.Transform("ssg:emailETM","Preview HTML",emailETM);
  var textVersion=removeHtmlTags(c[1].toString());
    var htmlNoSpaces=removeExtraLineSpaces(textVersion);
  return textVersion;
}

function web_generateHTML_etmObject(emailETM)
{
  //get HTML
  var c = ncm.publishing.Transform("ssg:emailETM","Preview HTML",emailETM);
  var htmlNoSpaces=removeExtraLineSpaces(c[1].toString());
  return htmlNoSpaces;
}
function removeHtmlTags(html) {

    //replace < and > inside if conditions used for segmentation
    var regexIfLH = new RegExp("<%if([^%]*)%>","g");

   html = html.replace(regexIfLH, function(match) {
   return match.replace(/</g, '##TAG_OPEN##').replace(/>/g, '##TAG_CLOSE##');
   });


    // Define regex patterns for <% and %> tags
    var regex1 = new RegExp("<%", "g");
    var regex2 = new RegExp("%>", "g");
    // Preserve <% and %> tags

    //any text before start of email to remove head, hidden preheader and html title, including styles.
    var beforeStartEmail = new RegExp("^([\\s\\S]*?)<!--Start of email-->","g");
    // replace functions
     var regex3 = new RegExp("&emsp;", "g");
     var regex4 = new RegExp("&#8203;", "g");
     var regex5 = new RegExp("&bull;", "g");
    html = html.toString().replace(beforeStartEmail,"").replace(regex1, '##PERCENT_OPEN##').replace(regex2, '##PERCENT_CLOSE##').replace(regex3,"").replace(regex4,"").replace(regex5,"");

    //Remove MSO tags to remove repeated URLs
    var msoTag=new RegExp("<!--\\[if mso\\][\\s\\S]*?<!\\[endif\\]-->","g");
     html = html.replace(msoTag, "")
     var roundRect=new RegExp("<v:roundrect[\\s\\S]*?<\\/v:roundrect>","g");
      html = html.replace(roundRect, "")

     var replaceIncludeView =  new RegExp("include view='([^']+)'","gi");
    html = html.replace(replaceIncludeView, 'include view=##VIEWQUOTE##$1##VIEWQUOTE##');

    // Handle <a> tags to include the href URL
    var anchorTagRegex = new RegExp('<a\\s+[^>]*href=([\"\'])(.*?)\\1[^>]*>', "gi");
   //var anchorTagRegex = new RegExp('href="([^"]+)"', "gi");
    html = html.replace(anchorTagRegex, '$2 ');


    // Define regex patterns for script, style, and noscript tags
    var scriptRegex = new RegExp("<script[^>]*>([\\s\\S]*?)<\\/script>", "gi");
    var styleRegex = new RegExp("<style[^>]*>([\\s\\S]*?)<\\/style>", "gi");
    var noscriptRegex = new RegExp("<noscript[^>]*>([\\s\\S]*?)<\\/noscript>", "gi");
    // Remove script, style, and noscript tags and their content
    html = html.replace(scriptRegex, '');
    html = html.replace(styleRegex, '');
    html = html.replace(noscriptRegex, '');



    // Define regex pattern for all other HTML tags, except for <%= %> and <% %>
    var htmlTagRegex = new RegExp("<(?!%[=]|%>)[^>]+(>|$)", "g");
    // Remove all other HTML tags
    html = html.replace(htmlTagRegex, '');

    // Define regex patterns for placeholders
    var percentOpenRegex = new RegExp("##PERCENT_OPEN##", "g");
    var percentCloseRegex = new RegExp("##PERCENT_CLOSE##", "g");
    var quoteViewRegex = new RegExp("##VIEWQUOTE##", "g");
    var tagOpenRegex = new RegExp("##TAG_OPEN##", "g");
    var tagCloseRegex = new RegExp("##TAG_CLOSE##", "g");
    // Replace placeholders with original <% and %> tags
    html = html.replace(percentOpenRegex, '<%').replace(percentCloseRegex, '%>').replace(quoteViewRegex, '\'').replace(tagOpenRegex,'<').replace(tagCloseRegex,">");
    //


    // Define regex pattern for multiple spaces, excluding newlines
    var multipleSpacesRegex = new RegExp("[ ]{2,}", "g");
    var nbsp = new RegExp("&nbsp;", "g");
    var re = new RegExp("\\n\\n","g");
    // Replace multiple spaces with a single space
    html = html.replace(multipleSpacesRegex, '##').replace(nbsp,"##").replace(re,"##");

    // Define regex pattern for multiple newlines
    var multipleNewlinesRegex = new RegExp("(##\\s*)+", "g");
    // Replace multiple newlines with a single newline
    html = html.replace(multipleNewlinesRegex, '');

    regex1 = new RegExp("&lt;", "g");
    regex2 = new RegExp("&gt;", "g");
    regex3 = new RegExp("&amp;","g");
    html=html.replace(regex1,"<").replace(regex2,">").replace(regex3,"&");

    var regexHttpsSpace=new RegExp("^\\s*(https:\\/\\/[^\\s]+)\\s*$", "g");
    var regexHttps=new RegExp("https", "g");
    html=html.replace(regexHttpsSpace,"").replace(regexHttps," https");

    //add space for include view perso blocks
    var regexIncludeViewSpace=new RegExp("[ ]*<%@", "g");
    html=html.replace(regexIncludeViewSpace," <%@");

    var renderingOffer = new RegExp('view="rendering/html"', "g");
    html=html.replace(renderingOffer,'view="rendering/txt"');

    // Trim leading and trailing whitespace
    return html.trim();


}
/*
function ssg_emailETM_GenerateTextVersionEmailETM(emailETM)
{
  var d=nms.delivery.load(emailETM.@etmInternalName);
  return web_generateTextVersionEmailETM(d);
}

function web_generateTextVersionEmailETM(delivery)
{
  //regex to convert href include view single quotes to double quotes
  var r=new RegExp("href='&lt;%@ include([^']+(?:'[^']+?)+)%&gt;'","g");
  var textContent="";
  try{
    textContent+=nms.delivery.HtmlToText(delivery.content.html.source.toString().replace("strokeweight=\"2pt\"","").replace(r,'href="&lt;%@ include $1 %&gt;"').replace("<p>&lt;%@ include proposition=","<tr><td><p>&lt;%@ include proposition=").replace("view='rendering/html' %&gt;</p>","view='rendering/txt' %&gt;</p></td></tr>"));
  }catch(e)
  {
  textContent+=ssg_emailWIreframeCM_GenerateTextVersion(delivery.content.content.emailETM);
  }
  return textContent;
}*/
 /**
  *
  * @param {*} parent
  * @returns
  *
  * Counts the number of child of the parent element
  * If current amount of child element is below the limit, it returns 0, so more children can be added
  * Else limit of children is reached
  */
 function ssg_emailWIreframeCM_GetNumberOfChilds(parent)
 {
   var i=0;
   for each(var c in parent.childs)
   {
       i++;
   }

   // Get wireframeBlockTypeLU
   var type = ssg.wireframeBlockTypeLU.load(parent.@wireframeBlockTypeID);


   var number = type.requiredFieldWireframeBlock.numberOfTimes;
   if(number == (i-1))
     return 0;
   else
     return 1;
 }

 /**
  *
  * @param {*} childs
  * @param {*} newID
  * @returns wireframe XML block
  *
  * The function enables users to duplicate blocks within the deliver templates.
  * The method takes the XML of the parent element, in our case the **emailWireframe** and the child element which is the selected **WireframeBlock** to be duplicated.
  * It creates a new ID, label and changes the last modified date to the current date.
  * Finally it appends the created new child block to the **emailWireframe** parent and return the updated version of it.
  */
 function ssg_emailWIreframeCM_DuplicatedChild(childs,newID)
 {

   var exist=0;
   for each(var c in childs)
   {
       if(c.@childID==newID)
         exist=1;
   }
   return exist;
 }

 /**
  *
  * @param {*} parent
  * @returns
  */
 function ssg_emailWIreframeCM_StoreCurrentChilds(parent)
 {

   var v = <oldChilds/>;

   for each (c in parent.childs)
   {

       v.appendChild(c);
   }

   return v;
 }


 /**
  *
  * @param {*} currentBlock
  * @param {*} emailWireframe
  * @returns emailWireframe XML
  *
  * The function modifies the XML of the template
  * It generates a new Block Id for the duplicated block, a new label and the current dateTime for the Last Modified date
  * Then it appends the new copied block to the emailWireframe parent XML element
  */
function ssg_emailWIreframeCM_EmailDuplicateBlock(currentBlock,emailWireframe)
{

  // New ID, Label and Modified date for the duplicated block
  var  newId = 0;
  var newLabel = "copy_" + currentBlock.@label;
  var getDate = new Date();
  var newLastModified = formatDate(getDate, "%4Y-%2M-%2D %2H:%2M:%2S.%3sZ");
  var newBlock = currentBlock;
  var bigId = 0;

  var currentBlocks=emailWireframe.blocks;
  var rankCounter=1;
  emailWireframe.blocks=new XML();

  for each(var block in currentBlocks)
  {


    block.@rank=rankCounter;
    emailWireframe.appendChild(block);
    if(currentBlock.@id==block.@id)
    {
      newBlock.@id = parseInt(currentBlock.@id) + 1;
      newBlock.@label = newLabel;
      newBlock.@lastModified = newLastModified;
      newBlock.@rank=rankCounter+1;
      emailWireframe.appendChild(newBlock);
      rankCounter++;
    }
    rankCounter++;



  }

  // Updating the newBlock's ID, Label and Last Modified date



  // Appending the new block to the emailWireframe XML element
 // emailWireframe.appendChild(newBlock);

  return emailWireframe;
 }




/**************************************************************************************************************************************
**********************************************METHODS FOR NEW VI***********************************************************************
**************************************************************************************************************************************/

function ssg_emailETM_GetTargetDataXMLProofs(delivery)
{


 var string0 =  new RegExp("targetData.[a-zA-Z0-9]+","g");
var targetData="<targetData>\n";
  var xmlT="";



      var sust3 = delivery.mailParameters.toXMLString().match(string0);
      if(sust3==null)
        sust3="";
      var sust2 = delivery.content.html.source.match(string0);
      if(sust2==null)
        sust2="";
      var sust=[];
      sust = sust.concat(sust3,sust2);

      var i=0;
      if(sust[0]!=null){
        for each(val in sust)
        {
          if(xmlT.indexOf(sust[i])<0)
          {

            xmlT+=sust[i]+",";
            targetData+="<" + sust[i].replace("targetData.","")+'>@@'+sust[i].replace("targetData.","")+'@@'+"</"+ sust[i].replace("targetData.","")+">\n";
          }

          i++;
        }
       }


   //remove last comma
   targetData=targetData.replace(/,$/,"");
   targetData+="</targetData>";

   return targetData;


}

function ssg_emailETM_AddSeedInformationProof(delivery)
{




  if(delivery.fcpParameters.seedList.where.condition==undefined)
  {

          if(delivery.content.content.emailWIreframeCM!=undefined){


              return delivery.content.content.emailWIreframeCM;
            }
            else{

             return delivery.content.content.emailETM;
            }

  }
  var cond=delivery.fcpParameters.seedList.where;


       var seedQ = xtk.queryDef.create(
       <queryDef schema="nms:seedMember" operation="select">
           <select>
             <node expr="@id"/>
             <node expr="[custom_nms_recipient/@account]" alias="@account"/>
             <node expr="targetData"/>
           </select>
           {cond}
           </queryDef>);

     var seedR= seedQ.ExecuteQuery();

     var string="<%if(recipient.origin=='SEED'){ ";

     for each (seed in seedR)
     {
        string+="if(recipient.account=='"+seed.@account+"'){ targetData="+seed.targetData.toXMLString()+";}";
     }
     string+="}%>";


      var newChild=<blocks label="Seed Module" rank="0" created="2021-06-24 14:22:09.100Z" createdBy-id="6345791" id="4692"
                isExistingNewBlock="0" lastModified="2023-03-30 17:00:28.174Z"
                modifiedBy-id="6345791" rankingWireframeBlockLink-cs="Dynamic Block"
                segmentRequired="0" segment="" wireframeBlockID="0" wireframeBlockTypeID="4692"
                wireframeBlockTypeLink-cs="Dynamic Block"><htmlContent>{string}</htmlContent></blocks>;

     if(delivery.content.content.emailWIreframeCM!=undefined){
       var currentBlocks=delivery.content.content.emailWIreframeCM.blocks;
      delivery.content.content.emailWIreframeCM.blocks = new XML();
      delivery.content.content.emailWIreframeCM.appendChild(newChild);
      delivery.content.content.emailWIreframeCM.appendChild(currentBlocks);

      return delivery.content.content.emailWIreframeCM;
     }
     else{
      delivery.content.content.emailETM.@etmInternalName=delivery.@id;

      var currentBlocks=delivery.content.content.emailETM.blocks;
      delivery.content.content.emailETM.blocks = new XML();
      delivery.content.content.emailETM.appendChild(newChild);
      delivery.content.content.emailETM.appendChild(currentBlocks);

      var d=NLWS.nmsDelivery.create(delivery);

       d.save();

      return delivery.content.content.emailETM;
     }



}




function ssg_emailWIreframeCM_UpdateHTMLETM(block,isPreview)
{
  var ctx, valueCode="", value="", varString="", html="", htmlCodeScript="";
  for each(ff in block.fields)
  {
      for each(c in ff.category)
      {
          for each (field in c.field)
          {

            if(field.@fieldType=='text')
                value=field.@fieldValue;
            else if(field.@fieldType=='html')
            {
                value=field.fieldCopyText;
            }
            else if(field.@fieldType=='imageURL')
            {
                value=field.fieldImageUrl_jst;
            }


           varString+=field.@fieldCode + "= '" + value + "' ";
           }
      }

    }

    for each(pp in block.properties)
    {
       for each(p in pp.property)
       {

         varString+="P_"+p.@propertyLabel.toUpperCase() + "= '" + p["@propertyValueEMWiref-cs"].split("-")[2] + "' ";

       }
    }
    ctx="<ctx " + varString + "/>";

    var script= xtk.jst.load("ssg:ETM_"+block["@wireframeBlockTypeLink-cs"]+".js");

    if(isPreview){
      var scriptHead= xtk.jst.load("ssg:ETM_M00_HEAD.js");
      scriptHead.code="<% var htmlTitle='Specsavers'; var hiddenPreheader='Specsavers';%> " + scriptHead.code;
      var htmlClosure="</table></td></tr></table></td></tr> </table>    <!--End of email-->    </div>  </body></html>";
      htmlCodeScript=scriptHead.code.toString()+script.code.toString()+htmlClosure;

     }
     else{
      htmlCodeScript=script.code;

     }

     var string =  new RegExp("<%","g");
     var string2 = new RegExp("%>","g");
     ctx = ctx.toString().replace(string,"&lt;%").replace(string2,"%&gt;");


     html = xtk.builder.EvaluateJavaScriptTemplate(<name/>,htmlCodeScript,ctx);

    return html.toString().slice(1);

}





function ssg_emailETM_GetConfigurationFieldsETM(wireframeBlockTypeID, blockFields)
{


     var cond="@wireframeBlockTypeID="+wireframeBlockTypeID;
     var wfQuery = xtk.queryDef.create(
     <queryDef schema="ssg:wireframeBlockFieldsMapping" operation="select">
         <select>
           <node expr="@alias"/>
           <node expr="[fieldWireframeMapping/@category]" alias="@category"/>
           <node expr="[fieldWireframeMapping/@type]" alias="@type"/>
           <node expr="@code" alias="@code"/>
           <node expr="@defaultValue"/>
         </select>
         <where>
           <condition expr={cond}/>
         </where>
          <orderBy>
           <node expr="[fieldWireframeMapping/@category]"/>
           <node expr="@alias"/>
         </orderBy>
         </queryDef>);

   var wfBlockFields= wfQuery.ExecuteQuery();
   var fields=<fields/>;
   var value="";
   var i=0;
   var category=<category/>;
   var categoryCopy=<categoryCopy/>
   var categoryLabel="";
   var field,fieldImageUrl_jst="";
   var fieldImageUrl="";
   var fieldCopyText="";
   var anyField=0;



   for each (f in wfBlockFields)
   {


      if(i==0){
        categoryLabel=f.@category;

          category=<category categoryLabel={categoryLabel}/>;
      }
      if(f.@type=='html')
        fieldCopyText=f.@defaultValue;
      else if(f.@type=='text')
        value=f.@defaultValue;
      else{
         fieldImageUrl=f.@defaultValue;
      }
      for each(ff in blockFields)
      {
            if(f.@category==ff.@categoryLabel)
            {
               value="";
               fieldCopyText="";
               fieldImageUrl_jst="";
              for each (field in ff)
              {

                if(f.@code==field.@fieldCode)
                {

                  value=field.@fieldValue;
                  fieldCopyText=field.fieldCopyText.toString();
                  fieldImageUrl=field.@fieldImageUrl;
                  fieldImageUrl_jst=field.fieldImageUrl_jst.toString();

                  break;
                }
              }
            }

      }
      if(i>0 && categoryLabel!=f.@category)
      {
             fields.appendChild(category)

          categoryLabel=f.@category;

            category=<category categoryLabel={categoryLabel}/>;

      }

      category.appendChild(<field fieldLabel={f.@alias} fieldValue={value} fieldType={f.@type} fieldCode={f.@code} fieldImageUrl={fieldImageUrl}>
                            <fieldImageUrl_jst>{fieldImageUrl_jst}</fieldImageUrl_jst>
                            <fieldCopyText>{fieldCopyText}</fieldCopyText>
                           </field>);



      i++;

   }
   fields.appendChild(category);

   return fields;


}




function web_getWireframeblockTypeLU(countryCode)
{
  var cond="@countryCode='"+countryCode+"'";
       var recpdtl = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockTypeLU" operation="select">
           <select>
             <node expr="@name"/>
             <node expr="@id"/>
           </select>
           <where>
             <condition expr={cond}/>
             <condition boolOperator="AND" expr="@isNewVI=1"/>
           </where>
           </queryDef>);

     var recplist= recpdtl.ExecuteQuery();

     return recplist;
}



function web_getPropertiesMapping(countryCode,wireframeBlockTypeID,blockProperties)
{


 var cond="@wireframeBlockTypeID="+wireframeBlockTypeID;

       var wfQuery = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockPropertyMapping" operation="select">
           <select>
             <node expr="propertyWireframeMapping" alias="@label"/>
             <node expr="@propertyLUID"/>
             <node expr="@value"/>
             <node expr="@code"/>
             <node expr="@id"/>
           </select>
           <where>
             <condition expr={cond}/>
           </where>
           <orderBy>
              <node expr="@propertyLUID"/>
           </orderBy>

           </queryDef>);

     var wfBlockProperties= wfQuery.ExecuteQuery();

     var properties=<properties/>;
     var property;
     var values=<values/>;
     var value="", codeBp="";
     var stringProperties="";
     var stringPropertyValue="";
     var pLabel="", pID;

     var pValues;
     var i=0;
     var selected=0;

     for each (f in wfBlockProperties)
     {

          selected=0;
          if(i==0)
          {
            pLabel=f.@label;
            pID=f.@propertyLUID;
            property=<property propertyLabel={pLabel} propertyId={pID}/>;


          }

          if(i>0 && pLabel!=f.@label)
          {

            properties.appendChild(property);
            pLabel=f.@label;
            pID=f.@propertyLUID;
            property=<property propertyLabel={pLabel} propertyId={pID}/>;

           }
           for each(bp in blockProperties.property){

           codeBp=bp["@propertyValueEMWiref-cs"].split("$")[2];

            if(bp.@propertyLabel==pLabel && bp.@propertyMappingId==f.@id && codeBp==f.@code)
            {
                selected=1;
            }
           }
           property.appendChild(<propertyValue value={f.@value} code={f.@code} id={f.@id} selected={selected}/>);
          i++;

      }
      properties.appendChild(property);
      return properties;
}

function ssg_emailETM_GetProperties(wireframeBlockTypeID, blockProperties)
 {

       var cond="@wireframeBlockTypeID="+wireframeBlockTypeID;
       var wfQuery = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockPropertyMapping" operation="select">
           <select>
             <node expr="propertyWireframeMapping" alias="@label"/>
             <node expr="@propertyLUID"/>
           </select>
           <where>
             <condition expr={cond}/>
           </where>
           <groupBy>
              <node expr="propertyWireframeMapping"/>
              <node expr="@propertyLUID"/>
           </groupBy>

           </queryDef>);

     var wfBlockProperties= wfQuery.ExecuteQuery();
     var properties=<properties/>;
     var property;
     var values=<values/>;
     var value="";
     var stringProperties="";
     var stringPropertyValue="";


     var i=0;
     for each (f in wfBlockProperties)
     {
          property=<property propertyLabel={f.@label} propertyId={f.@propertyLUID}/>;
          properties.appendChild(property);



      }
      /* <properties>
      <property propertyId="1000" propertyLabel="Colour" propertyMappingID="16030"
                propertyValueEMWiref-cs="Colour-Coloured">
        <propertyValueEMWiref id="16030" propertyValueEMWiref-cs="Colour-Coloured"/>
      </property>
    </properties>*/

     return properties;


 }


function ssg_emailETM_RefreshDeliveryContent(deliveryObject)
{
  if(deliveryObject.content.content.emailETM.@etmInternalName!=deliveryObject.@id)
  {

    /*recreating email ETM node to avoid XLNS issues*/

      var emailETM=<emailETM country-cs={deliveryObject.content.content.emailETM["@country-cs"]} countryCode={deliveryObject.content.content.emailETM.@countryCode} created={deliveryObject.content.content.emailETM.@created}
                    createdBy-id={deliveryObject.content.content.emailETM["@createdBy-id"]} etmInternalName="-2"
                    hiddenPreheader={deliveryObject.content.content.emailETM.@hiddenPreheader} htmlTitle={deliveryObject.content.content.emailETM.@htmlTitle}
                    id={deliveryObject.content.content.emailETM.@id} label={deliveryObject.content.content.emailETM.@label} lastModified={deliveryObject.content.content.emailETM.@lastModified}
                    modifiedBy-id={deliveryObject.content.content.emailETM["@modifiedBy-id"]} name={deliveryObject.content.content.emailETM.@name} updateTextManually={deliveryObject.content.content.emailETM.@updateTextManually}
                    xtkschema="ssg:emailETM"/>;
      var googleAnnotations=deliveryObject.content.content.emailETM.googleAnnotations;
      var changeHistory=deliveryObject.content.content.emailETM.changeHistory;
      emailETM.appendChild(googleAnnotations);



      var textContent=<textContent>{deliveryObject.content.content.emailETM.textContent.toString()}</textContent>;
      emailETM.appendChild(textContent);
      var blocks, xmlStr;
      var regex=new RegExp("xmlns:[\\w\\-]+=\"[^\"]*\"","g");

      //ctx.vars.emailETM=d.content.content.emailETM;
      for each (bb in deliveryObject.content.content.emailETM.blocks)
      {
        // Convert to string and remove xmlns attributes using regex
        xmlStr = bb.toXMLString();
        xmlStr = xmlStr.replace(regex, "");
        blocks=new XML(xmlStr);
        emailETM.appendChild(blocks);
      }
      for each (changeHistory in deliveryObject.content.content.emailETM.changeHistory)
      {
        emailETM.appendChild(changeHistory);
      }
    /**/

    var newXML=<contentTest>
                   {emailETM}
                   <sourceHTML>{deliveryObject.content.html.source}</sourceHTML>
                   <sourceText>{deliveryObject.content.text.source}</sourceText>
                </contentTest>;

    //return d.content.content.emailETM;
    return newXML;
  }
  else
  {
    try{
    d=nms.delivery.load(deliveryObject.@id);

    var emailETM=<emailETM country-cs={d.content.content.emailETM["@country-cs"]} countryCode={d.content.content.emailETM.@countryCode} created={d.content.content.emailETM.@created}
                    createdBy-id={d.content.content.emailETM["@createdBy-id"]} etmInternalName={deliveryObject.@id}
                    hiddenPreheader={d.content.content.emailETM.@hiddenPreheader} htmlTitle={d.content.content.emailETM.@htmlTitle}
                    id={d.content.content.emailETM.@id} label={d.content.content.emailETM.@label} lastModified={d.content.content.emailETM.@lastModified}
                    modifiedBy-id={d.content.content.emailETM["@modifiedBy-id"]} name={d.content.content.emailETM.@name} updateTextManually={d.content.content.emailETM.@updateTextManually}
                    xtkschema="ssg:emailETM"/>;

      var googleAnnotations=d.content.content.emailETM.googleAnnotations;
      var changeHistory=d.content.content.emailETM.changeHistory;
      emailETM.appendChild(googleAnnotations);



      var textContent=<textContent>{d.content.content.emailETM.textContent.toString()}</textContent>;
      emailETM.appendChild(textContent);
      var blocks, xmlStr;
      var regex=new RegExp("xmlns:[\\w\\-]+=\"[^\"]*\"","g");

      for each (bb in d.content.content.emailETM.blocks)
      {
        // Convert to string and remove xmlns attributes using regex
        xmlStr = bb.toXMLString();
        xmlStr = xmlStr.replace(regex, "");
        blocks=new XML(xmlStr);
        emailETM.appendChild(blocks);
      }
      //the change history comes from the deliveryObject as is the real time object
      for each (changeHistory in deliveryObject.content.content.emailETM.changeHistory)
      {
        emailETM.appendChild(changeHistory);
      }
    /**/

    var newXML=<contentTest>
                   {emailETM}
                   <sourceHTML>{d.content.html.source}</sourceHTML>
                   <sourceText>{d.content.text.source}</sourceText>
                </contentTest>;

    //return d.content.content.emailETM;
    return newXML;
    }catch(e)
    {
      return deliveryObject.content.content.emailETM;
    }
  }

}


function ssg_emailETM_GetDeliveryIsNewInfo(deliveryObject, isNew, modelId)
{
  if(deliveryObject.@state!=0)
    return 0;
  if(isNew=="true" && modelId!=0 && deliveryObject.@id!=modelId)
  {
    return -1;
  }
  else if(deliveryObject.@id!=deliveryObject.content.content.emailETM.@etmInternalName)
  {
    return -2;
    //return deliveryObject.@id;
  }
  return 0;

}


function ssg_emailETM_SaveDeliveryObject(deliveryObject)
{

    deliveryObject.content.content.emailETM.@etmInternalName=deliveryObject.@id;
    var d=NLWS.nmsDelivery.create(deliveryObject);

    d.save();
    return deliveryObject;
}




function getContent(wireframeBlockTypeName, ctxPreview,htmlTitle,hiddenPreheader,isPreview)
{
    var stringPreview="",htmlCodeScript="",headCtx="";
    var stringQ =  new RegExp("\"","g");
    var string =  new RegExp("<","g");
     var string2 = new RegExp(">","g");
      var string3 = new RegExp("&nbsp;","g");
      var string4= new RegExp("&","g");
    var script= xtk.jst.load("ssg:ETM_"+wireframeBlockTypeName+".js");
    htmlTitle=htmlTitle.toString().replace(stringQ,"'").replace(string4,"&amp;").replace(string,"&lt;").replace(string2,"&gt;").replace(string3,"&lt;br&gt;");
      hiddenPreheader=hiddenPreheader.toString().replace(stringQ,"'").replace(string4,"&amp;").replace(string,"&lt;").replace(string2,"&gt;").replace(string3,"&lt;br&gt;");

    if(isPreview==1){
      var scriptHead= xtk.jst.load("ssg:ETM_M00_HEAD.js");
      var scriptEnd= xtk.jst.load("ssg:ETM_M00_ENDPreview.js");
      headCtx="htmlTitle=\""+htmlTitle+"\" hiddenPreheader=\""+hiddenPreheader+"\""
      htmlCodeScript=scriptHead.code.toString()+script.code.toString()+scriptEnd.code.toString();
    }else{
      htmlCodeScript=script.code;
    }
     var ctxVar="<ctx " + ctxPreview.toString() + " " + headCtx + "/>";

      var oldContext, isAdmin=0;
      if(application.operator.rights.indexOf("admin")!=-1)
      {
        isAdmin=1;
      }
     //If operator is not an admin, logon Escalation
      if(!isAdmin)
      {
        oldContext = logonEscalation('webapp');
      }
      try{
          stringPreview = xtk.builder.EvaluateJavaScriptTemplate(<name/>,htmlCodeScript,ctxVar).slice(1);
          if(!isAdmin){
              logonWithContext(oldContext); // log back in as previous user
          }
      }catch(e){
        logError("JS ERROR IS " + e.toString());
      }

     return stringPreview;


}



function web_getHelpText(wireframeBlockTypeId)
{

 var wf=ssg.wireframeBlockTypeLU.load(wireframeBlockTypeId);
 return wf.requiredFieldWireframeBlock.helpText;

}




function getCtx(blocks,countryCode)
{

     /*var stringQ =  new RegExp("\"","g");
    var string =  new RegExp("<","g");
     var string2 = new RegExp(">","g");
      var string3 = new RegExp("&nbsp;","g");
        var string4= new RegExp("&","g");*/
      var fieldLabel,fieldCode,fieldValue,fieldType,replaced;
    var ctxPreview="";

    var expr="";

   if(blocks.@isExistingNewBlock==1)
   {

     var cond="@wireframeBlockID="+blocks.@wireframeBlockID;
     var cond2="@versionStatus="+blocks.@wireframeBlockVersionStatus;
       var recpdtl = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockVersions" operation="getIfExists">
           <select>
             <node expr="@id"/>
           </select>
           <where>
             <condition expr={cond}/>
             <condition boolOperator="AND" expr={cond2}/>
           </where>
           </queryDef>);

     var recplist= recpdtl.ExecuteQuery();
     var wfV=ssg.wireframeBlockVersions.load(recplist.@id);

     return wfV.htmlContent;
   }

    for each(c in blocks.fields.category)
    {

        cat=c.@categoryLabel;
        for each(f in c.field)
        {

            fieldLabel=f.@fieldLabel;
            fieldCode=f.@fieldCode;
            fieldType=f.@fieldType;
            if(fieldType=='text')
            {
                fieldValue=f.@fieldValue;
            }
            else if(fieldType=='imageURL')
            {
                fieldValue=f.@fieldImageUrl;
            }
            else if(fieldType=='html')
            {

                fieldValue = f.fieldCopyText.toString();

            }
            //fieldValue=fieldValue.toString().replace(stringQ,"'").replace(string4,"&amp;").replace(string,"&lt;").replace(string2,"&gt;").replace(string3,"&lt;br&gt;");
            fieldValue=escapeXmlStr(fieldValue.toString());
            fieldValue=fieldValue.toString().replace(/#EMOJI#/g,"&amp;#");

            ctxPreview+=fieldCode+'="'+fieldValue+'" ';


        }

    }

    for each(pp in blocks.properties.property)
    {

         ctxPreview+='P_'+pp.@propertyLabel.toUpperCase() + '="' + pp["@propertyValueEMWiref-cs"].split("$")[2] + '" ';


    }
    ctxPreview+="COUNTRYCODE=\""+countryCode+"\"";
    return ctxPreview;
}

function getBlocksData(blocks,countryCode)
{

   if(blocks.@isExistingNewBlock==1)
   {

     var cond="@wireframeBlockID="+blocks.@wireframeBlockID;
     var cond2="@versionStatus="+blocks.@wireframeBlockVersionStatus;
       var recpdtl = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockVersions" operation="getIfExists">
           <select>
             <node expr="@id"/>
           </select>
           <where>
             <condition expr={cond}/>
             <condition boolOperator="AND" expr={cond2}/>
           </where>
           </queryDef>);

     var recplist= recpdtl.ExecuteQuery();
     var wfV=ssg.wireframeBlockVersions.load(recplist.@id);

     return wfV.blocksData;
   }
    var fieldLabel,fieldCode,fieldValue,fieldType,replaced;
    var ctxPreview="";
    var expr="";
    for each(c in blocks.fields.category)
    {

        cat=c.@categoryLabel;
        for each(f in c.field)
        {

            fieldLabel=f.@fieldLabel;
            fieldCode=f.@fieldCode;
            fieldType=f.@fieldType;
            if(fieldType=='text')
            {
                fieldValue=f.@fieldValue;
            }
            else if(fieldType=='imageURL')
            {
                fieldValue=f.@fieldImageUrl;
            }
            else if(fieldType=='html')
            {

                fieldValue = f.fieldCopyText.toString();

            }
            fieldValue=fieldValue.toString();


            ctxPreview+=fieldCode+"="+fieldValue+"##";


        }

    }

    for each(pp in blocks.properties.property)
    {

         ctxPreview+='P_'+pp.@propertyLabel.toUpperCase() + "=" + pp["@propertyValueEMWiref-cs"].split("$")[2] + "##";


    }
    ctxPreview+="COUNTRYCODE='"+countryCode+"'";
    return ctxPreview;

}



function ssg_emailETM_GetConfigurationFieldsETMBlocksData(wireframeBlockTypeID, fields, blocksData)
{

    var blockDataS="", fieldType="",fieldValue="";
    if(blocksData==undefined || blocksData=="")
    {

     for each(cat in fields.category)
      {

              for each (f in cat.field)
              {

                fieldType=f.@fieldType;
                if(fieldType=='text')
                {
                    fieldValue=f.@fieldValue;
                }
                else if(fieldType=='imageURL')
                {
                    fieldValue=f.@fieldImageUrl;
                }
                else if(fieldType=='html')
                {

                    fieldValue = f.fieldCopyText.toString();

                }
                blocksData+=f.@fieldCode+"="+fieldValue+"##";
                }
      }

    }




    blockDataS=blocksData.match("[a-zA-Z0-9_]*?=[\\s\\S]*?##","g");



     var cond="@wireframeBlockTypeID="+wireframeBlockTypeID;
     var wfQuery = xtk.queryDef.create(
     <queryDef schema="ssg:wireframeBlockFieldsMapping" operation="select">
         <select>
           <node expr="@alias"/>
           <node expr="[fieldWireframeMapping/@category]" alias="@category"/>
           <node expr="[fieldWireframeMapping/@type]" alias="@type"/>
           <node expr="@code" alias="@code"/>
           <node expr="@defaultValue"/>
         </select>
         <where>
           <condition expr={cond}/>
         </where>
          <orderBy>
           <node expr="[fieldWireframeMapping/@category]"/>
           <node expr="@alias"/>
         </orderBy>
         </queryDef>);

   var wfBlockFields= wfQuery.ExecuteQuery();
   var fields=<fields/>;
   var value="";
   var i=0;
   var category=<category/>;
   var categoryCopy=<categoryCopy/>
   var categoryLabel="";
   var field,fieldImageUrl_jst="";
   var fieldImageUrl="";
   var fieldCopyText="";
   var anyField=0;
   var value2;
   for each (f in wfBlockFields)
   {


      if(i==0){
        categoryLabel=f.@category;

          category=<category categoryLabel={categoryLabel}/>;
      }
      if(f.@type=='html')
        fieldCopyText=f.@defaultValue;
      else if(f.@type=='text')
        value=f.@defaultValue;
      else{
         fieldImageUrl=f.@defaultValue;
      }
       var stringReg =  new RegExp("^(.*?)=","g");
       var codeCompare,matchCompare;
      for each (c in blockDataS)
      {
          matchCompare=c.match(stringReg,f.@code);
          if(c.match!=null)
          {
           codeCompare=matchCompare[0].toString().replace("=","");
          }
          else{
            codeCompare="";
          }
       //   if(c.indexOf(f.@code)!=-1)
          if(codeCompare==f.@code)
          {

                  value2=c.replace("##","").replace(f.@code+"=","");

                  if(f.@type=='html')
                  fieldCopyText=value2;
                  else if(f.@type=='text')
                  value=value2;
                  else{
                   fieldImageUrl=value2;
                   }
          }

      }
      if(i>0 && categoryLabel!=f.@category)
      {
             fields.appendChild(category)

          categoryLabel=f.@category;

            category=<category categoryLabel={categoryLabel}/>;

      }

      category.appendChild(<field fieldLabel={f.@alias} fieldValue={value} fieldType={f.@type} fieldCode={f.@code} fieldImageUrl={fieldImageUrl}>
                            <fieldImageUrl_jst>{fieldImageUrl_jst}</fieldImageUrl_jst>
                            <fieldCopyText>{fieldCopyText}</fieldCopyText>
                           </field>);



      i++;

   }
   fields.appendChild(category);

   return fields;


}




function web_getPropertiesMappingBlocksData(countryCode,wireframeBlockTypeID,blockProperties, blocksData)
{


 var cond="@wireframeBlockTypeID="+wireframeBlockTypeID;

       var wfQuery = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockPropertyMapping" operation="select">
           <select>
             <node expr="propertyWireframeMapping" alias="@label"/>
             <node expr="@propertyLUID"/>
             <node expr="@value"/>
             <node expr="@code"/>
             <node expr="@id"/>
           </select>
           <where>
             <condition expr={cond}/>
           </where>
           <orderBy>
              <node expr="@propertyLUID"/>
           </orderBy>

           </queryDef>);

     var wfBlockProperties= wfQuery.ExecuteQuery();

     var properties=<properties/>;
     var property;
     var values=<values/>;
     var value="", codeBp="";
     var stringProperties="";
     var stringPropertyValue="";
     var pLabel="", pID;

     var pValues;
     var i=0;
     var selected=0;

     if(blocksData==undefined || blocksData=="")
    {
     for each(property in blockProperties.property)
      {
            blocksData+="P_"+property["@propertyValueEMWiref-cs"].toString().split("$")[0].toUpperCase()+"="+property["@propertyValueEMWiref-cs"].toString().split("$")[2]+"##";

      }

    }

    var blockDataS=blocksData.match("[a-zA-Z0-9]*?=[\\s\\S]*?##","g");

    var labelBp='';
     for each (f in wfBlockProperties)
     {

          selected=0;
          if(i==0)
          {
            pLabel=f.@label;
            pID=f.@propertyLUID;
            property=<property propertyLabel={pLabel} propertyId={pID}/>;


          }

          if(i>0 && pLabel!=f.@label)
          {

            properties.appendChild(property);
            pLabel=f.@label;
            pID=f.@propertyLUID;
            property=<property propertyLabel={pLabel} propertyId={pID}/>;

           }
           for each(s in blockDataS){
           s=s.replace("##","");

           codeBp=s.split("=")[1];
           labelBp=s.split("=")[0].replace("P_","");

            if(labelBp==pLabel.toUpperCase() && codeBp==f.@code)
            {
                selected=1;
            }
           }
           property.appendChild(<propertyValue value={f.@value} code={f.@code} id={f.@id} selected={selected}/>);
          i++;

      }
      properties.appendChild(property);
      return properties;

}

function ssg_wireframeBlockFieldsMapping_CheckOfferTrackingFields(trackingOfferEngine,wireframeBlockTypeID)
{


  if(trackingOfferEngine==1 || trackingOfferEngine==2)
  {
    var cond="@trackingOfferEngine="+trackingOfferEngine;
     var cond2="@wireframeBlockTypeID="+wireframeBlockTypeID;
       var wfQDef = xtk.queryDef.create(
       <queryDef schema="ssg:wireframeBlockFieldsMapping" operation="getIfExists">
           <select>
              <node expr="@id"/>
             <node expr="@fieldLUID"/>
             <node expr="@wireframeBlockTypeID"/>
           </select>
           <where>
             <condition expr={cond}/>
             <condition boolOperator="AND" expr={cond2}/>
           </where>
           </queryDef>);

     var result= wfQDef.ExecuteQuery();
     if(result.@id!=undefined){
      return 0
    }
  }
  return 1;
}