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
                    %><!-- M01 Preheader (visible) -->
                    <tr>
                      <td class="xPad-16" align="center" valign="top" style="padding:16px 0;">
                        <div id="header">
                          <table class="wFull" cellpadding="0" cellspacing="0" border="0" role="presentation" style="width: 600px; max-width: 600px;">
                            <tr>
                              <td class="silver-bg smoke-txt gmail-black" align="left" valign="top" style="background-color:#ECECEC; color: #50504E; width: 66%; padding-right: 16px;">
                                <p class="xMar-0" style="font-size: 12px; line-height: 18px;"><%=ctx.@PHTEXT%></p>
                              </td>
                              <td class="silver-bg smoke-txt" align="right" valign="top" style="background-color:#ECECEC; color: #50504E; width: 33%; padding-left: 16px;"><%=perso('if(document.mode != "mirror" && document.mode != "forward"){')%>
                                <p class="xMar-0" style="font-size: 12px; line-height: 18px;">
                                  <a href="<%=ctx.@MIRRORURL%>" style="color: #50504E;"><%=ctx.@PHMIRROR%></a>
                                </p><%=perso('}')%>
                              </td>
                              </a>
                            </tr>
                          </table>
                        </div>
                      </td>
                    </tr>