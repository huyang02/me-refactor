import { BackButton } from "@/components/ui/back-button"

const HoverPage = () => {
  return (
    <>
      {/* 全局样式 */}
      <style>
        {`
          @import url("https://fonts.googleapis.com/css2?family=Bungee&display=swap");

          body {
            margin: 0;
            padding: 0;
          }

          /* 星空背景样式 */
          .stars-background {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
            overflow: hidden;
            z-index: 0;
          }

          .stars1 {
            width: 1px;
            height: 1px;
            background: transparent;
            box-shadow: 1804px 1265px #FFF, 365px 332px #FFF, 86px 1888px #FFF, 1888px 484px #FFF, 199px 1489px #FFF, 1459px 1010px #FFF, 807px 388px #FFF, 855px 558px #FFF, 83px 1095px #FFF, 1418px 377px #FFF, 677px 886px #FFF, 862px 1709px #FFF, 1058px 1085px #FFF, 50px 1772px #FFF, 1941px 1544px #FFF, 377px 900px #FFF, 184px 712px #FFF, 1797px 1928px #FFF, 507px 1861px #FFF, 1849px 19px #FFF, 1399px 200px #FFF, 972px 497px #FFF, 795px 1109px #FFF, 746px 970px #FFF, 1524px 972px #FFF, 1631px 389px #FFF, 1026px 1016px #FFF, 1295px 862px #FFF, 1258px 1876px #FFF, 791px 189px #FFF, 1519px 45px #FFF, 592px 1405px #FFF, 620px 130px #FFF, 1044px 1171px #FFF, 37px 1578px #FFF, 1589px 86px #FFF, 1024px 528px #FFF, 1613px 568px #FFF, 912px 1175px #FFF, 1177px 133px #FFF, 67px 1641px #FFF, 1168px 357px #FFF, 310px 1873px #FFF, 1187px 573px #FFF, 308px 1839px #FFF, 565px 24px #FFF, 1691px 1555px #FFF, 1384px 1551px #FFF, 179px 861px #FFF, 1850px 1966px #FFF, 1169px 1979px #FFF, 1182px 1522px #FFF, 616px 751px #FFF, 1083px 908px #FFF, 684px 766px #FFF, 67px 955px #FFF, 1813px 1714px #FFF, 1256px 1413px #FFF, 332px 803px #FFF, 1670px 1921px #FFF, 362px 211px #FFF, 1513px 423px #FFF, 1304px 1145px #FFF, 1292px 1168px #FFF, 611px 802px #FFF, 1297px 575px #FFF, 540px 1289px #FFF, 1551px 1678px #FFF, 1545px 237px #FFF, 423px 138px #FFF, 1088px 28px #FFF, 642px 1637px #FFF, 429px 1293px #FFF, 1276px 1900px #FFF, 1168px 1696px #FFF, 847px 837px #FFF, 151px 1395px #FFF, 1490px 75px #FFF, 1588px 131px #FFF, 1739px 1358px #FFF, 709px 624px #FFF, 343px 502px #FFF, 1342px 1690px #FFF, 175px 1722px #FFF, 964px 1299px #FFF, 892px 1326px #FFF, 519px 1142px #FFF, 1014px 193px #FFF, 1181px 360px #FFF, 325px 139px #FFF, 482px 1199px #FFF, 613px 8px #FFF, 1976px 1125px #FFF, 346px 60px #FFF, 1565px 818px #FFF, 268px 1590px #FFF, 213px 1666px #FFF, 800px 464px #FFF, 974px 1825px #FFF, 1066px 23px #FFF, 1995px 1499px #FFF, 666px 1130px #FFF, 1234px 567px #FFF, 789px 1456px #FFF, 1567px 234px #FFF, 456px 1789px #FFF, 1890px 890px #FFF, 234px 456px #FFF, 1678px 1234px #FFF, 890px 678px #FFF, 1345px 1567px #FFF, 567px 1345px #FFF, 1123px 789px #FFF, 345px 1123px #FFF, 1789px 345px #FFF, 678px 1890px #FFF, 1456px 678px #FFF, 234px 1456px #FFF, 1567px 1123px #FFF, 890px 234px #FFF, 1234px 1789px #FFF, 456px 890px #FFF, 1678px 456px #FFF, 789px 1678px #FFF, 1345px 789px #FFF, 567px 1234px #FFF, 1123px 567px #FFF, 345px 1345px #FFF, 1789px 1567px #FFF, 678px 345px #FFF, 1456px 1789px #FFF, 234px 678px #FFF, 1567px 1456px #FFF, 890px 1123px #FFF, 1234px 345px #FFF, 456px 1567px #FFF, 1678px 890px #FFF, 789px 234px #FFF, 1345px 1456px #FFF, 567px 678px #FFF, 1123px 1234px #FFF, 345px 567px #FFF, 1789px 1678px #FFF, 678px 1890px #FFF, 1456px 345px #FFF, 234px 1789px #FFF, 1567px 678px #FFF, 890px 1456px #FFF, 312px 987px #FFF, 1654px 312px #FFF, 876px 1654px #FFF, 1321px 876px #FFF, 543px 1321px #FFF, 1765px 543px #FFF, 987px 1765px #FFF, 1198px 987px #FFF, 432px 1198px #FFF, 1543px 432px #FFF, 765px 1543px #FFF, 1987px 765px #FFF, 321px 1987px #FFF, 1654px 321px #FFF, 876px 1098px #FFF, 1432px 876px #FFF, 543px 1765px #FFF, 1876px 543px #FFF, 654px 1876px #FFF, 1234px 654px #FFF, 987px 1432px #FFF, 1543px 987px #FFF, 432px 1234px #FFF, 1765px 432px #FFF, 321px 1543px #FFF, 1098px 321px #FFF, 876px 1765px #FFF, 1432px 1098px #FFF, 543px 876px #FFF, 1765px 1432px #FFF, 654px 543px #FFF, 1876px 1765px #FFF, 234px 654px #FFF, 1543px 1876px #FFF, 987px 234px #FFF, 1234px 1543px #FFF, 432px 987px #FFF, 1765px 1234px #FFF, 321px 432px #FFF, 1098px 1765px #FFF, 876px 321px #FFF, 1432px 1098px #FFF, 543px 876px #FFF, 1765px 1432px #FFF, 654px 543px #FFF, 1876px 1765px #FFF, 234px 654px #FFF, 1543px 1876px #FFF, 987px 234px #FFF, 1234px 1543px #FFF, 432px 987px #FFF, 1765px 1234px #FFF, 321px 432px #FFF, 1098px 1765px #FFF, 876px 321px #FFF, 145px 1823px #FFF, 1956px 145px #FFF, 723px 1956px #FFF, 1389px 723px #FFF, 512px 1389px #FFF, 1667px 512px #FFF, 834px 1667px #FFF, 1278px 834px #FFF, 456px 1278px #FFF, 1901px 456px #FFF, 289px 1901px #FFF, 1534px 289px #FFF, 712px 1534px #FFF, 1823px 712px #FFF, 378px 1823px #FFF, 1645px 378px #FFF, 923px 1645px #FFF, 1156px 923px #FFF, 534px 1156px #FFF, 1778px 534px #FFF, 201px 1778px #FFF, 1489px 201px #FFF, 867px 1489px #FFF, 1312px 867px #FFF, 645px 1312px #FFF, 1934px 645px #FFF, 423px 1934px #FFF, 1567px 423px #FFF, 789px 1567px #FFF, 1245px 789px #FFF, 512px 1245px #FFF, 1890px 512px #FFF, 334px 1890px #FFF, 1623px 334px #FFF, 956px 1623px #FFF, 1289px 956px #FFF, 478px 1289px #FFF, 1712px 478px #FFF, 845px 1712px #FFF, 1134px 845px #FFF, 567px 1134px #FFF, 1823px 567px #FFF, 290px 1823px #FFF, 1556px 290px #FFF, 823px 1556px #FFF, 1367px 823px #FFF, 634px 1367px #FFF, 1945px 634px #FFF, 412px 1945px #FFF, 1678px 412px #FFF, 801px 1678px #FFF, 1223px 801px #FFF, 545px 1223px #FFF, 1867px 545px #FFF, 378px 1867px #FFF, 1601px 378px #FFF, 934px 1601px #FFF, 1267px 934px #FFF, 489px 1267px #FFF, 1734px 489px #FFF, 856px 1734px #FFF, 1189px 856px #FFF, 523px 1189px #FFF, 1812px 523px #FFF, 345px 1812px #FFF, 1578px 345px #FFF, 812px 1578px #FFF, 1345px 812px #FFF, 667px 1345px #FFF, 1923px 667px #FFF, 434px 1923px #FFF, 1656px 434px #FFF, 889px 1656px #FFF, 1234px 889px #FFF, 556px 1234px #FFF, 1845px 556px #FFF, 389px 1845px #FFF, 1612px 389px #FFF, 945px 1612px #FFF, 1278px 945px #FFF, 501px 1278px #FFF, 1767px 501px #FFF, 823px 1767px #FFF, 1156px 823px #FFF, 534px 1156px #FFF, 1889px 534px #FFF, 367px 1889px #FFF, 1623px 367px #FFF, 912px 1623px #FFF, 1245px 912px #FFF, 578px 1245px #FFF, 1801px 578px #FFF, 401px 1801px #FFF, 1634px 401px #FFF, 867px 1634px #FFF, 1212px 867px #FFF, 545px 1212px #FFF, 1878px 545px #FFF, 423px 1878px #FFF, 1645px 423px #FFF, 978px 1645px #FFF, 1289px 978px #FFF, 512px 1289px #FFF, 1734px 512px #FFF, 845px 1734px #FFF, 1167px 845px #FFF, 501px 1167px #FFF, 1823px 501px #FFF, 356px 1823px #FFF, 1589px 356px #FFF, 923px 1589px #FFF, 1256px 923px #FFF, 589px 1256px #FFF, 1912px 589px #FFF, 434px 1912px #FFF, 1667px 434px #FFF, 901px 1667px #FFF, 1223px 901px #FFF, 556px 1223px #FFF, 1845px 556px #FFF, 389px 1845px #FFF, 1612px 389px #FFF, 945px 1612px #FFF, 1278px 945px #FFF;
            animation: animStar 50s linear infinite;
          }

          .stars1:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: 1px;
            height: 1px;
            background: transparent;
            box-shadow: 1804px 1265px #FFF, 365px 332px #FFF, 86px 1888px #FFF, 1888px 484px #FFF, 199px 1489px #FFF, 1459px 1010px #FFF, 807px 388px #FFF, 855px 558px #FFF, 83px 1095px #FFF, 1418px 377px #FFF, 677px 886px #FFF, 862px 1709px #FFF, 1058px 1085px #FFF, 50px 1772px #FFF, 1941px 1544px #FFF, 377px 900px #FFF, 184px 712px #FFF, 1797px 1928px #FFF, 507px 1861px #FFF, 1849px 19px #FFF, 1399px 200px #FFF, 972px 497px #FFF, 795px 1109px #FFF, 746px 970px #FFF, 1524px 972px #FFF, 1631px 389px #FFF, 1026px 1016px #FFF, 1295px 862px #FFF, 1258px 1876px #FFF, 791px 189px #FFF, 1519px 45px #FFF, 592px 1405px #FFF, 620px 130px #FFF, 1044px 1171px #FFF, 37px 1578px #FFF, 1589px 86px #FFF, 1024px 528px #FFF, 1613px 568px #FFF, 912px 1175px #FFF, 1177px 133px #FFF, 67px 1641px #FFF, 1168px 357px #FFF, 310px 1873px #FFF, 1187px 573px #FFF, 308px 1839px #FFF, 565px 24px #FFF, 1691px 1555px #FFF, 1384px 1551px #FFF, 179px 861px #FFF, 1850px 1966px #FFF, 1169px 1979px #FFF, 1182px 1522px #FFF, 616px 751px #FFF, 1083px 908px #FFF, 684px 766px #FFF, 67px 955px #FFF, 1813px 1714px #FFF, 1256px 1413px #FFF, 332px 803px #FFF, 1670px 1921px #FFF, 362px 211px #FFF, 1513px 423px #FFF, 1304px 1145px #FFF, 1292px 1168px #FFF, 611px 802px #FFF, 1297px 575px #FFF, 540px 1289px #FFF, 1551px 1678px #FFF, 1545px 237px #FFF, 423px 138px #FFF, 1088px 28px #FFF, 642px 1637px #FFF, 429px 1293px #FFF, 1276px 1900px #FFF, 1168px 1696px #FFF, 847px 837px #FFF, 151px 1395px #FFF, 1490px 75px #FFF, 1588px 131px #FFF, 1739px 1358px #FFF, 709px 624px #FFF, 343px 502px #FFF, 1342px 1690px #FFF, 175px 1722px #FFF, 964px 1299px #FFF, 892px 1326px #FFF, 519px 1142px #FFF, 1014px 193px #FFF, 1181px 360px #FFF, 325px 139px #FFF, 482px 1199px #FFF, 613px 8px #FFF, 1976px 1125px #FFF, 346px 60px #FFF, 1565px 818px #FFF, 268px 1590px #FFF, 213px 1666px #FFF, 800px 464px #FFF, 974px 1825px #FFF, 1066px 23px #FFF, 1995px 1499px #FFF, 666px 1130px #FFF, 1234px 567px #FFF, 789px 1456px #FFF, 1567px 234px #FFF, 456px 1789px #FFF, 1890px 890px #FFF, 234px 456px #FFF, 1678px 1234px #FFF, 890px 678px #FFF, 1345px 1567px #FFF, 567px 1345px #FFF, 1123px 789px #FFF, 345px 1123px #FFF, 1789px 345px #FFF, 678px 1890px #FFF, 1456px 678px #FFF, 234px 1456px #FFF, 1567px 1123px #FFF, 890px 234px #FFF, 1234px 1789px #FFF, 456px 890px #FFF, 1678px 456px #FFF, 789px 1678px #FFF, 1345px 789px #FFF, 567px 1234px #FFF, 1123px 567px #FFF, 345px 1345px #FFF, 1789px 1567px #FFF, 678px 345px #FFF, 1456px 1789px #FFF, 234px 678px #FFF, 1567px 1456px #FFF, 890px 1123px #FFF, 1234px 345px #FFF, 456px 1567px #FFF, 1678px 890px #FFF, 789px 234px #FFF, 1345px 1456px #FFF, 567px 678px #FFF, 1123px 1234px #FFF, 345px 567px #FFF, 1789px 1678px #FFF, 678px 1890px #FFF, 1456px 345px #FFF, 234px 1789px #FFF, 1567px 678px #FFF, 890px 1456px #FFF, 312px 987px #FFF, 1654px 312px #FFF, 876px 1654px #FFF, 1321px 876px #FFF, 543px 1321px #FFF, 1765px 543px #FFF, 987px 1765px #FFF, 1198px 987px #FFF, 432px 1198px #FFF, 1543px 432px #FFF, 765px 1543px #FFF, 1987px 765px #FFF, 321px 1987px #FFF, 1654px 321px #FFF, 876px 1098px #FFF, 1432px 876px #FFF, 543px 1765px #FFF, 1876px 543px #FFF, 654px 1876px #FFF, 1234px 654px #FFF, 987px 1432px #FFF, 1543px 987px #FFF, 432px 1234px #FFF, 1765px 432px #FFF, 321px 1543px #FFF, 1098px 321px #FFF, 876px 1765px #FFF, 1432px 1098px #FFF, 543px 876px #FFF, 1765px 1432px #FFF, 654px 543px #FFF, 1876px 1765px #FFF, 234px 654px #FFF, 1543px 1876px #FFF, 987px 234px #FFF, 1234px 1543px #FFF, 432px 987px #FFF, 1765px 1234px #FFF, 321px 432px #FFF, 1098px 1765px #FFF, 876px 321px #FFF, 1432px 1098px #FFF, 543px 876px #FFF, 1765px 1432px #FFF, 654px 543px #FFF, 1876px 1765px #FFF, 234px 654px #FFF, 1543px 1876px #FFF, 987px 234px #FFF, 1234px 1543px #FFF, 432px 987px #FFF, 1765px 1234px #FFF, 321px 432px #FFF, 1098px 1765px #FFF, 876px 321px #FFF, 145px 1823px #FFF, 1956px 145px #FFF, 723px 1956px #FFF, 1389px 723px #FFF, 512px 1389px #FFF, 1667px 512px #FFF, 834px 1667px #FFF, 1278px 834px #FFF, 456px 1278px #FFF, 1901px 456px #FFF, 289px 1901px #FFF, 1534px 289px #FFF, 712px 1534px #FFF, 1823px 712px #FFF, 378px 1823px #FFF, 1645px 378px #FFF, 923px 1645px #FFF, 1156px 923px #FFF, 534px 1156px #FFF, 1778px 534px #FFF, 201px 1778px #FFF, 1489px 201px #FFF, 867px 1489px #FFF, 1312px 867px #FFF, 645px 1312px #FFF, 1934px 645px #FFF, 423px 1934px #FFF, 1567px 423px #FFF, 789px 1567px #FFF, 1245px 789px #FFF, 512px 1245px #FFF, 1890px 512px #FFF, 334px 1890px #FFF, 1623px 334px #FFF, 956px 1623px #FFF, 1289px 956px #FFF, 478px 1289px #FFF, 1712px 478px #FFF, 845px 1712px #FFF, 1134px 845px #FFF, 567px 1134px #FFF, 1823px 567px #FFF, 290px 1823px #FFF, 1556px 290px #FFF, 823px 1556px #FFF, 1367px 823px #FFF, 634px 1367px #FFF, 1945px 634px #FFF, 412px 1945px #FFF, 1678px 412px #FFF, 801px 1678px #FFF, 1223px 801px #FFF, 545px 1223px #FFF, 1867px 545px #FFF, 378px 1867px #FFF, 1601px 378px #FFF, 934px 1601px #FFF, 1267px 934px #FFF, 489px 1267px #FFF, 1734px 489px #FFF, 856px 1734px #FFF, 1189px 856px #FFF, 523px 1189px #FFF, 1812px 523px #FFF, 345px 1812px #FFF, 1578px 345px #FFF, 812px 1578px #FFF, 1345px 812px #FFF, 667px 1345px #FFF, 1923px 667px #FFF, 434px 1923px #FFF, 1656px 434px #FFF, 889px 1656px #FFF, 1234px 889px #FFF, 556px 1234px #FFF, 1845px 556px #FFF, 389px 1845px #FFF, 1612px 389px #FFF, 945px 1612px #FFF, 1278px 945px #FFF, 501px 1278px #FFF, 1767px 501px #FFF, 823px 1767px #FFF, 1156px 823px #FFF, 534px 1156px #FFF, 1889px 534px #FFF, 367px 1889px #FFF, 1623px 367px #FFF, 912px 1623px #FFF, 1245px 912px #FFF, 578px 1245px #FFF, 1801px 578px #FFF, 401px 1801px #FFF, 1634px 401px #FFF, 867px 1634px #FFF, 1212px 867px #FFF, 545px 1212px #FFF, 1878px 545px #FFF, 423px 1878px #FFF, 1645px 423px #FFF, 978px 1645px #FFF, 1289px 978px #FFF, 512px 1289px #FFF, 1734px 512px #FFF, 845px 1734px #FFF, 1167px 845px #FFF, 501px 1167px #FFF, 1823px 501px #FFF, 356px 1823px #FFF, 1589px 356px #FFF, 923px 1589px #FFF, 1256px 923px #FFF, 589px 1256px #FFF, 1912px 589px #FFF, 434px 1912px #FFF, 1667px 434px #FFF, 901px 1667px #FFF, 1223px 901px #FFF, 556px 1223px #FFF, 1845px 556px #FFF, 389px 1845px #FFF, 1612px 389px #FFF, 945px 1612px #FFF, 1278px 945px #FFF;
          }

          .stars2 {
            width: 2px;
            height: 2px;
            background: transparent;
            box-shadow: 114px 658px #FFF, 236px 768px #FFF, 1130px 1503px #FFF, 486px 592px #FFF, 1353px 1407px #FFF, 1583px 1741px #FFF, 450px 1479px #FFF, 1845px 327px #FFF, 1520px 361px #FFF, 580px 1699px #FFF, 1277px 1233px #FFF, 1697px 943px #FFF, 568px 1135px #FFF, 1273px 263px #FFF, 788px 126px #FFF, 1834px 1911px #FFF, 1147px 1652px #FFF, 651px 567px #FFF, 79px 1897px #FFF, 1590px 666px #FFF, 923px 1234px #FFF, 1765px 890px #FFF, 345px 1567px #FFF, 1456px 456px #FFF, 678px 1789px #FFF, 1234px 1123px #FFF, 567px 678px #FFF, 1890px 1345px #FFF, 234px 1456px #FFF, 1678px 234px #FFF, 890px 1567px #FFF, 1345px 890px #FFF, 456px 1234px #FFF, 1567px 1678px #FFF, 789px 456px #FFF, 1123px 1789px #FFF, 345px 890px #FFF, 1789px 1234px #FFF, 678px 1456px #FFF, 1456px 678px #FFF, 234px 1345px #FFF, 1567px 234px #FFF, 890px 1890px #FFF, 1234px 567px #FFF, 456px 1678px #FFF, 1678px 1123px #FFF, 789px 345px #FFF, 1345px 1567px #FFF, 567px 1789px #FFF, 1123px 890px #FFF, 345px 1234px #FFF, 1789px 456px #FFF, 678px 1456px #FFF, 1456px 1678px #FFF, 234px 789px #FFF, 1567px 1345px #FFF, 890px 567px #FFF, 1234px 1890px #FFF, 456px 1123px #FFF, 1678px 345px #FFF, 789px 1567px #FFF, 1345px 234px #FFF, 567px 1456px #FFF, 1123px 1678px #FFF, 345px 890px #FFF, 1789px 1234px #FFF, 678px 567px #FFF, 1456px 1789px #FFF, 234px 1123px #FFF, 1567px 456px #FFF, 890px 1345px #FFF, 1234px 678px #FFF, 456px 1567px #FFF, 1678px 890px #FFF, 789px 1234px #FFF, 1345px 1456px #FFF, 567px 234px #FFF, 1123px 1678px #FFF, 345px 1789px #FFF, 1789px 567px #FFF, 678px 1345px #FFF, 1456px 1123px #FFF, 234px 890px #FFF, 1567px 1234px #FFF, 890px 456px #FFF, 1234px 1678px #FFF, 456px 789px #FFF, 1678px 1345px #FFF, 789px 1567px #FFF, 1345px 234px #FFF, 567px 1456px #FFF, 1123px 678px #FFF, 345px 1890px #FFF, 1789px 1123px #FFF, 678px 1234px #FFF, 1456px 567px #FFF, 234px 1789px #FFF, 1567px 345px #FFF, 890px 1456px #FFF, 1234px 890px #FFF, 456px 1678px #FFF;
            animation: animStar 100s linear infinite;
          }

          .stars2:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: 2px;
            height: 2px;
            background: transparent;
            box-shadow: 114px 658px #FFF, 236px 768px #FFF, 1130px 1503px #FFF, 486px 592px #FFF, 1353px 1407px #FFF, 1583px 1741px #FFF, 450px 1479px #FFF, 1845px 327px #FFF, 1520px 361px #FFF, 580px 1699px #FFF, 1277px 1233px #FFF, 1697px 943px #FFF, 568px 1135px #FFF, 1273px 263px #FFF, 788px 126px #FFF, 1834px 1911px #FFF, 1147px 1652px #FFF, 651px 567px #FFF, 79px 1897px #FFF, 1590px 666px #FFF, 923px 1234px #FFF, 1765px 890px #FFF, 345px 1567px #FFF, 1456px 456px #FFF, 678px 1789px #FFF, 1234px 1123px #FFF, 567px 678px #FFF, 1890px 1345px #FFF, 234px 1456px #FFF, 1678px 234px #FFF, 890px 1567px #FFF, 1345px 890px #FFF, 456px 1234px #FFF, 1567px 1678px #FFF, 789px 456px #FFF, 1123px 1789px #FFF, 345px 890px #FFF, 1789px 1234px #FFF, 678px 1456px #FFF, 1456px 678px #FFF, 234px 1345px #FFF, 1567px 234px #FFF, 890px 1890px #FFF, 1234px 567px #FFF, 456px 1678px #FFF, 1678px 1123px #FFF, 789px 345px #FFF, 1345px 1567px #FFF, 567px 1789px #FFF, 1123px 890px #FFF, 345px 1234px #FFF, 1789px 456px #FFF, 678px 1456px #FFF, 1456px 1678px #FFF, 234px 789px #FFF, 1567px 1345px #FFF, 890px 567px #FFF, 1234px 1890px #FFF, 456px 1123px #FFF, 1678px 345px #FFF, 789px 1567px #FFF, 1345px 234px #FFF, 567px 1456px #FFF, 1123px 1678px #FFF, 345px 890px #FFF, 1789px 1234px #FFF, 678px 567px #FFF, 1456px 1789px #FFF, 234px 1123px #FFF, 1567px 456px #FFF, 890px 1345px #FFF, 1234px 678px #FFF, 456px 1567px #FFF, 1678px 890px #FFF, 789px 1234px #FFF, 1345px 1456px #FFF, 567px 234px #FFF, 1123px 1678px #FFF, 345px 1789px #FFF, 1789px 567px #FFF, 678px 1345px #FFF, 1456px 1123px #FFF, 234px 890px #FFF, 1567px 1234px #FFF, 890px 456px #FFF, 1234px 1678px #FFF, 456px 789px #FFF, 1678px 1345px #FFF, 789px 1567px #FFF, 1345px 234px #FFF, 567px 1456px #FFF, 1123px 678px #FFF, 345px 1890px #FFF, 1789px 1123px #FFF, 678px 1234px #FFF, 1456px 567px #FFF, 234px 1789px #FFF, 1567px 345px #FFF, 890px 1456px #FFF, 1234px 890px #FFF, 456px 1678px #FFF;
          }

          .stars3 {
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: 519px 875px #FFF, 1497px 751px #FFF, 1256px 88px #FFF, 1168px 1791px #FFF, 1884px 109px #FFF, 1465px 451px #FFF, 450px 370px #FFF, 1560px 703px #FFF, 1788px 1997px #FFF, 1047px 963px #FFF, 823px 1345px #FFF, 1678px 567px #FFF, 345px 1789px #FFF, 1234px 890px #FFF, 567px 1456px #FFF, 1890px 234px #FFF, 234px 1678px #FFF, 1456px 1123px #FFF, 789px 345px #FFF, 1345px 1567px #FFF, 456px 789px #FFF, 1567px 1234px #FFF, 890px 1456px #FFF, 1123px 678px #FFF, 345px 1345px #FFF, 1789px 890px #FFF, 678px 1567px #FFF, 1456px 234px #FFF, 234px 1123px #FFF, 1567px 456px #FFF, 890px 1789px #FFF, 1234px 345px #FFF, 456px 1234px #FFF, 1678px 1890px #FFF, 789px 567px #FFF, 1345px 1678px #FFF, 567px 890px #FFF, 1123px 1345px #FFF, 345px 1456px #FFF, 1789px 1123px #FFF, 678px 234px #FFF, 1456px 1567px #FFF, 234px 789px #FFF, 1567px 1345px #FFF, 890px 456px #FFF, 1234px 1678px #FFF, 456px 1890px #FFF, 1678px 1234px #FFF, 789px 1123px #FFF;
            animation: animStar 150s linear infinite;
          }

          .stars3:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: 519px 875px #FFF, 1497px 751px #FFF, 1256px 88px #FFF, 1168px 1791px #FFF, 1884px 109px #FFF, 1465px 451px #FFF, 450px 370px #FFF, 1560px 703px #FFF, 1788px 1997px #FFF, 1047px 963px #FFF, 823px 1345px #FFF, 1678px 567px #FFF, 345px 1789px #FFF, 1234px 890px #FFF, 567px 1456px #FFF, 1890px 234px #FFF, 234px 1678px #FFF, 1456px 1123px #FFF, 789px 345px #FFF, 1345px 1567px #FFF, 456px 789px #FFF, 1567px 1234px #FFF, 890px 1456px #FFF, 1123px 678px #FFF, 345px 1345px #FFF, 1789px 890px #FFF, 678px 1567px #FFF, 1456px 234px #FFF, 234px 1123px #FFF, 1567px 456px #FFF, 890px 1789px #FFF, 1234px 345px #FFF, 456px 1234px #FFF, 1678px 1890px #FFF, 789px 567px #FFF, 1345px 1678px #FFF, 567px 890px #FFF, 1123px 1345px #FFF, 345px 1456px #FFF, 1789px 1123px #FFF, 678px 234px #FFF, 1456px 1567px #FFF, 234px 789px #FFF, 1567px 1345px #FFF, 890px 456px #FFF, 1234px 1678px #FFF, 456px 1890px #FFF, 1678px 1234px #FFF, 789px 1123px #FFF;
          }

          @keyframes animStar {
            from {
              transform: translateY(0px);
            }
            to {
              transform: translateY(-2000px);
            }
          }

          .hover-page {
            position: relative;
            margin: 0;
            height: 100vh;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: 1fr;
            z-index: 1;
          }

          .background-one,
          .background-two,
          .background-three {
            background-color: transparent;
          }

          .link-container {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            height: 100%;
            position: relative;
            z-index: 0;
          }

          .hover-link {
            font-family: "Bungee", cursive;
            font-size: 2.5em;
            text-decoration: none;
          }

          .link-one {
            color: #53d9d1;
            transition: color 1s cubic-bezier(0.32, 0, 0.67, 0);
            line-height: 1em;
          }

          .link-one:hover {
            color: #111;
            transition: color 1s cubic-bezier(0.33, 1, 0.68, 1);
          }

          .link-one::before {
            content: "";
            position: absolute;
            z-index: -1;
            width: 100%;
            height: 100%;
            top: 0;
            right: 0;
            background-color: #53d9d1;
            clip-path: circle(0% at 50% calc(50%));
            transition: clip-path 1s cubic-bezier(0.65, 0, 0.35, 1);
          }

          .link-one:hover::before {
            clip-path: circle(100% at 50% 50%);
          }

          .link-one::after {
            content: "";
            position: absolute;
            z-index: -1;
            width: 100%;
            height: 100%;
            top: 0;
            right: 0;
            background-color: #151515;
            clip-path: polygon(
              40% 0%,
              60% 0%,
              60% 0%,
              40% 0%,
              40% 100%,
              60% 100%,
              60% 100%,
              40% 100%
            );
            transition: clip-path 1s cubic-bezier(0.65, 0, 0.35, 1);
          }

          .link-one:hover::after {
            clip-path: polygon(
              40% 10%,
              60% 10%,
              60% 35%,
              40% 35%,
              40% 90%,
              60% 90%,
              60% 65%,
              40% 65%
            );
          }

          .link-two {
            color: #f27b9b;
            transition: color 1s cubic-bezier(0.32, 0, 0.67, 0);
          }

          .link-two:hover {
            color: #111;
            transition: color 1s cubic-bezier(0.33, 1, 0.68, 1);
          }

          .link-two::before {
            content: "";
            position: absolute;
            z-index: -2;
            width: 100%;
            height: 100%;
            top: 0;
            right: 0;
            clip-path: polygon(
              0% -20%,
              100% -30%,
              100% -10%,
              0% 0%,
              0% 130%,
              100% 120%,
              100% 100%,
              0% 110%
            );
            background-color: #f27b9b;
            transition: clip-path 1s cubic-bezier(0.25, 1, 0.5, 1);
          }

          .link-two:hover::before {
            clip-path: polygon(
              0% 10%,
              100% 0%,
              100% 20%,
              0% 30%,
              0% 100%,
              100% 90%,
              100% 70%,
              0% 80%
            );
          }

          .link-two::after {
            content: "";
            position: absolute;
            z-index: -1;
            width: 5ch;
            height: 5ch;
            top: 50%;
            right: 50%;
            transform: translate(50%, -50%) rotate(0deg) scale(0);
            transition: transform 1s ease;
            background-color: #f27b9b;
          }

          .link-two:hover::after {
            transform: translate(50%, -50%) rotate(135deg) scale(1);
          }

          .link-three {
            color: #eb7132;
          }

          .link-three::after {
            content: "";
            position: absolute;
            z-index: 2;
            width: 50%;
            height: 100%;
            top: 0%;
            left: 0%;
            transform: translate(0, -50%) scaleY(0);
            transition: transform 1s ease;
            mix-blend-mode: difference;
            clip-path: polygon(
              20% 60%,
              100% 60%,
              100% 40%,
              20% 40%,
              20% 0%,
              60% 0%,
              60% 20%,
              20% 20%
            );
            background-color: #eb7132;
          }

          .link-three:hover::after {
            transform: translate(0, 0%) scaleY(1);
          }

          .link-three::before {
            content: "";
            position: absolute;
            z-index: 2;
            width: 50%;
            height: 100%;
            bottom: 0%;
            right: 0%;
            transform: translate(0, 50%) scaleY(0);
            transition: transform 1s ease;
            mix-blend-mode: difference;
            clip-path: polygon(
              80% 40%,
              0% 40%,
              0% 60%,
              80% 60%,
              80% 100%,
              40% 100%,
              40% 80%,
              80% 80%
            );
            background-color: #eb7132;
          }

          .link-three:hover::before {
            transform: translate(0%, 0%) scaleY(1);
          }

          @media (max-width: 768px) {
            .hover-page {
              grid-template-columns: 1fr;
              grid-template-rows: repeat(3, 1fr);
            }
          }
        `}
      </style>

      {/* 星空背景 */}
      <div className="stars-background">
        <div className="stars1"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>

      {/* 返回按钮 */}
      <BackButton to="/" />

      {/* 主要内容 */}
      <div className="hover-page">
        <div className="background-one">
          <div className="link-container">
            <a className="hover-link link-one" href="#">
              Three
            </a>
          </div>
        </div>
        <div className="background-two link-container">
          <a className="hover-link link-two" href={`${import.meta.env.BASE_URL}fancy`}>
            Fancy
          </a>
        </div>
        <div className="background-three link-container">
          <a className="hover-link link-three" href="#">
            Links
          </a>
        </div>
      </div>
    </>
  )
}

export default HoverPage
