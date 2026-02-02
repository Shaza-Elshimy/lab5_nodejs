
export default function template(email) {
  return `
    <!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="x-apple-disable-message-reformatting">
    <meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title></title>
    <!--[if mso]>
    <noscript>
      <xml>
        <o:OfficeDocumentSettings>
          <o:PixelsPerInch>96</o:PixelsPerInch>
        </o:OfficeDocumentSettings>
      </xml>
    </noscript>
    <![endif]-->
    <!-- CSS Reset : BEGIN -->
    <!--[if mso]>
    <style>
      * {
      font-family: Arial, sans-serif !important;
      }
    </style>
    <![endif]-->
    <style>
      :root {
      color-scheme: light;
      supported-color-schemes: light;
      }
      html,
      body {
      margin: 0 auto !important;
      padding: 0 !important;
      height: 100% !important;
      width: 100% !important;
      }
      /* center email on Android 4.4 - margin reset */
      div[style*="margin: 16px 0"] {
      margin: 0 !important;
      }
      table,
      td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
      }
      table {
      border-spacing: 0 !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
      margin: 0 auto !important;
      mso-table-lspace:0;
      mso-table-rspace:0; 
      }
      /*La poste hack*/
      h2,h3{
      padding:0;
      margin:0;
      border:0;
      background:none;
      }
    </style>
    <!--[if (mso)>
      <style type="text/css">
      a {
      text-decoration: none;
      }
      </style>
      <![endif]--> 
      <style>
      /* Fix for Outlook links color fix for links and visited links */
      span.MsoHyperlink {
      color: inherit !important;
      mso-style-priority: 99 !important;
      }
      span.MsoHyperlinkFollowed {
      color: inherit !important;
      mso-style-priority: 99 !important;
      }
      /*  Apple Mail / iOS Mail apps */
      #root [x-apple-data-detectors=true],
      a[x-apple-data-detectors=true],
      [x-apple-data-detectors-type="calendar-event"]{
      border-bottom: 0 !important;
      cursor: default !important;
      color: inherit !important;
      -webkit-text-decoration-color: inherit !important;
      text-decoration: none !important;
      font-size: inherit !important;
      font-family: inherit !important;
      font-weight: inherit !important;
      line-height: inherit !important;
      }
      /*Gmail*/
      u + .body a {
      color: inherit;
      text-decoration: none;
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      }
      /*Samsung Mail*/
      #MessageViewBody a {
      color: inherit;
      text-decoration: none;
      font-size: inherit;
      font-family: inherit;
      font-weight: inherit;
      line-height: inherit;
      }
      </style>
      <style>
      .btn-td,
      .btn-a {
      transition: all 100ms ease-in;
      }
      .btn-td-primary:hover,
      .btn-a-primary:hover {
      background: #414A8B !important;
      border-color: #414A8B !important;
      }
      .btn-td-white:hover,
      .btn-a-white:hover {
      background: #F7F7F7 !important;
      color: #525ca3 !important;
      border-color: #F7F7F7 !important;
      }
      .m-content {
      display: none !important;
      max-height: none !important;
      mso-hide: all !important;
      height: 0 !important;
      }
      </style>
      <style>
      @media screen and (max-width: 680px) {
      .cc-column,
      .cc-column-center {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      direction: ltr !important;
      }
      .cc-column table {
      height: auto !important;
      }
      .cc-column img {
      max-width: 100% !important;
      }
      .cc-column-center {
      text-align: center !important;
      }
      .d-content {
      display: none !important;
      height: 0 !important;
      }
      .m-content {
      display: block !important;
      width: auto !important;
      max-height: none !important;
      overflow: visible !important;
      height: 100% !important;
      }
      .cc-on-narrow {
      text-align: center !important;
      display: block !important;
      margin-left: auto !important;
      margin-right: auto !important;
      float: none !important;
      }
      table.cc-on-narrow {
      display: inline-block !important;
      }
      /*SPECIFIC CSS: END*/
      }
      </style>
      <style>
      @media screen and (max-width:680px){
      h1{
      font-size:35px !important;
      line-height:35px !important;
      }
      }
      </style>
      </head>
      <body style="margin: 0 auto !important; padding: 0 !important;background-color: #F2F2F2;">
      <div role="article" aria-roledescription="email" aria-label="email name" lang="en" dir="ltr" style="width: 100%;background-color: #F2F2F2;">
      <!--[if mso]>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F2F2F2;">
      <tr>
        <td>
          <![endif]-->
          <div style="display:none;max-height:0;overflow:hidden">pre header</div>
          <div style="max-width: 680px; margin: 0 auto;">
            <table align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" style="width:680px; width:100% !important; max-width:680px;">
              <!---------------------------->
              <!-- EMAIL CONTENT : BEGIN -->
              <!---------------------------->
              <tr>
                <td  height="300" background="https://picsum.photos/680/300" align="center" valign="top" style="background:url(https://picsum.photos/680/300)  center / cover no-repeat;text-align: center;background-image:url(https://picsum.photos/680/300); background-position: center center !important; background-repeat:no-repeat !important; background-size: cover !important;">
                  <!--[if mso]>
                  <v:rect xmlns_v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="position:relative;top:0;width:680px;height:300px;" alt="">
                    <v:fill type="frame" aspect="atleast" src="https://picsum.photos/680/300" color="#000000" opacity="50%"/>
                  </v:rect>
                  <v:line id="myline" from="10pt,10pt" to="30pt,0pt" style="position:relative;mso-position-horizontal:center;top:100px" alt="">
                    <v:fill on="True" color="#ffa500"/>
                    <v:path textpathok="True"/>
                    <v:textpath on="True" string="ARE YOU" style="font-family:Arial,sans-serif; font-size:48px; mso-line-height-rule: exactly;line-height:48px;font-weight:bold;color:#ffa500;"/>
                  </v:line>
                  <v:line id="myline2" from="10pt,10pt" to="30pt,0pt" style="position:relative;mso-position-horizontal:center;top:150px">
                    <v:fill on="True" color="#ffa500"/>
                    <v:path textpathok="True"/>
                    <v:textpath on="True" string="AN EMAIL GEEK ?" style="font-family:Arial,sans-serif; font-size:48px;mso-line-height-rule:exactly;line-height:48px;color:#ffa500;font-weight:bold"/>
                  </v:line>
                  <![endif]-->
                  <!--[if !mso]><!-->
                  <div style="vertical-align:middle;margin-top:60px">
                    <h1 style="font-family:Arial,sans-serif; font-size:48px; mso-line-height-rule: exactly;line-height: 48px;  color: #ffa500;transform:rotate(-20deg);text-transform:uppercase">Are you</h1>
                    <h1 style="font-family:Arial,sans-serif; font-size:48px; mso-line-height-rule: exactly;line-height: 48px;  color: #ffa500;transform:rotate(-20deg);text-transform:uppercase">An Email Geek ?</h1>
                  </div>
                  <!--<![endif]-->
                </td>
              </tr>
              <tr>
                <td style="background-color:#ffffff;padding-top:30px;padding-left:10px;padding-right:10px;padding-bottom:10px;text-align:left">
                  <!--[if mso]>
                  <table role="presentation" border="0" cellspacing="0" cellpadding="0" width="660">
                    <tr>
                      <td valign="top" style="text-align:left">
                        <![endif]-->
                        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                          <tr>
                            <td style="padding: 10px;font-family: 'Arial', sans-serif;font-size:14px;mso-line-height-rule: exactly; line-height: 21px;color:#0C2340;">
                              <p style="margin:0;">
                                <strong>romeL muspi rolod sit meat<span style="color:#525ca3"> meroL muspi rdolo tis
                                amet</span></strong>
                              </p>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding:10px; font-family: Arial, sans-serif; font-size:14px; mso-line-height-rule: exactly;line-height: 21px; color: #0C2340;text-align:left">
                              <p style="margin:0">ersetunoctc idinspagci i,tle sed od eidusmo peormt iiudnctdni tu elabor et dreool nmaag laiuqa. Tesull asrimu a maid cnsaeaem sed nmie. <strong style="color:#525ca3">ocrcesnuett cadinisigp ,tile sed od deiousm ropmet cn.undiitd</strong>
                              </p>
                              <p style="margin:0">tU sicuuabf irlvupan emuenletm grtneie nmei enequ. dlfeniEe qmua ciigidspan ievta pnroi satsigit .lsin cA lefis donce te odio nequleele.tps</p>
                            </td>
                          </tr>
                        </table>
                        <!--[if mso]>
                      </td>
                    </tr>
                  </table>
                  <![endif]-->
                </td>
              </tr>
              <tr>
                <td style="padding: 10px;background-color:#ffffff;">
                  <!-- Button : BEGIN -->
                  <table align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: auto;">
                    <tr>
                      <td class="btn-td btn-td-primary" style="border-radius: 30px; background: #F8485E;text-align:center">
                        <a class="btn-a btn-a-primary" href="http://localhost:4000/verifyAccount/${email}" style="border: 1px solid #F8485E; font-family: Arial,sans-serif; font-size:14px; mso-line-height-rule: exactly;line-height: 14px; text-decoration: none; padding: 10px 31px; color: #ffffff; font-weight:bold;display: block; border-radius: 30px;">
                          <!--[if mso]> <span style="mso-text-raise:9pt;letter-spacing: 25px;mso-font-width:-100%;">&nbsp;</span><![endif]-->confirmation button<!--[if mso]><span style="mso-text-raise:-9pt;letter-spacing: 25px;mso-font-width:-100%;">&nbsp;</span><![endif]-->
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td align="center" valign="top" style="font-size:0; padding: 10px; background-color:#ffffff;">
                  <!--[if mso]>
                  <table role="presentation" border="0" cellspacing="0" cellpadding="0" width="660">
                    <tr>
                      <td valign="top" style="text-align:left">
                        <![endif]-->
                        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                          <tr>
                            <td style="padding:10px; font-family: Arial, sans-serif; font-size:14px; mso-line-height-rule: exactly;line-height: 21px; color: #0C2340;text-align:left">
                              <p style="margin:0">ergevLea leiga kforamresw ot rvoedip a ubtosr nyosspis ofr ihgh evlel esev.orvwi itrtIevae apapceorsh ot rcrptoeao rgattsye frsteo eatrooabilvcl gihtnkin ot hrtrfue the lrevloa vulae rstppno.ooii acriOlyalgn grow ehctsiloh world vwie fo diupetvisr nitvnnaoio aiv loewkaprc teiridysv nadwetee.rmponm</p>
                            </td>
                          </tr>
                        </table>
                        <!--[if mso]>
                      </td>
                    </tr>
                  </table>
                  <![endif]-->
                </td>
              </tr>
              <!---------------------------->
              <!--  EMAIL CONTENT: END   -->
              <!---------------------------->
            </table>
          </div>
          <!--[if mso]>
        </td>
      </tr>
    </table>
    <![endif]-->
    </div>
    </body>
</html>
`
}