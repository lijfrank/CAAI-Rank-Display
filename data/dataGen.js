/*
 * dataGen.js
 *
 * Author:      Frank Lee (Jiang Li)
 * Website:     https://lijfrank.github.io/
 * Repository:  https://github.com/lijfrank-open/CAAI-Rank-Display/
 * License:     MIT License
*/

const caaiRankList = 
  "T1\tAAAI\tAAAI Conference on Artificial Intelligence\t/conf/aaai\t/conf/aaai/aaai\n" +
  "T1\tCICAI\tCAAI International Conference on Artificial Intelligence\t/conf/cicai\t/conf/cicai/cicai\n" +
  "T1\tIJCAI\tInternational Joint Conference on Artificial Intelligence\t/conf/ijcai\t/conf/ijcai/ijcai\n" +
  "T2\tUAI\tConference on Uncertainty in Artificial Intelligence\t/conf/uai\t/conf/uai/uai\n" +
  "T2\tAISTATS\tInternational Conference on Artificial Intelligence and Statistics\t/conf/aistats\t/conf/aistats/aistats\n" +
  "T2\tECAI\tEuropean Conference on Artificial Intelligence\t/conf/ecai\t/conf/ecai/ecai\n" +
  "T3\tACAIT\tAsian Conference on Artificial Intelligence Technology\t2026.acaitconf.com\t2026.acaitconf.com/2026.acaitconf.com\n" +
  "T3\tGECCO\tGenetic and Evolutionary Computation Conference\t/conf/gecco\t/conf/gecco/gecco\n" +
  "T3\tCEC\tIEEE Congress on Evolutionary Computation\t/conf/cec\t/conf/cec/cec\n" +
  "T3\tICTAI\tIEEE International Conference on Tools with  Artificial Intelligence\t/conf/ictai\t/conf/ictai/ictai\n" +
  "T3\tWCCI\tIEEE World Congress on Computational Intelligence\t/conf/wcci\t/conf/wcci/wcci\n" +
  "T3\tICANN\tInternational Conference on Artificial Neural Networks\t/conf/icann\t/conf/icann/icann\n" +
  "T3\tICDSP\tInternational Conference on Digital Signal Processing\t/conf/icdsp\t/conf/icdsp/icdsp\n" +
  "T3\tICONIP\tInternational Conference on Neural Information Processing\t/conf/iconip\t/conf/iconip/iconip\n" +
  "T3\tIJCNN\tInternational Joint Conference on Neural Networks\t/conf/ijcnn\t/conf/ijcnn/ijcnn\n" +
  "T3\tPRICAI\tPacific Rim International Conference on Artificial Intelligence\t/conf/pricai\t/conf/pricai/pricai\n" +
  "T2\tEMBC\tAnnual International Conference of the IEEE Engineering in Medicine and Biology Society\t/conf/embc\t/conf/embc/embc\n" +
  "T2\tBIBM\tIEEE International Conference on Bioinformatics and Biomedicine\t/conf/bibm\t/conf/bibm/bibm\n" +
  "T2\tAIED\tInternational Conference on Artificial Intelligence in Education\t/conf/aied\t/conf/aied/aied\n" +
  "T2\tMICCAI\tInternational Conference on Medical Image Computing and Computer-Assisted Intervention\tmiccai.org\tmiccai.org/miccai.org\n" +
  "T2\tPPSN\tParallel Problem Solving from Nature\t/conf/ppsn\t/conf/ppsn/ppsn\n" +
  "T3\tSMC\tIEEE Conference on Systems, Man and Cybernetics\t/conf/smc\t/conf/smc/smc\n" +
  "T3\tIGARSS\tIEEE International Geoscience and Remote Sensing Symposium\t/conf/igarss\t/conf/igarss/igarss\n" +
  "T3\tER\tInternational Conference on Conceptual Modeling\t/conf/er\t/conf/er/er\n" +
  "T2\tCogSci\tAnnual Meeting of the Cognitive Science Society\t/conf/cogsci\t/conf/cogsci/cogsci\n" +
  "T1\tICLR\tInternational Conference on Learning Representations\t/conf/iclr\t/conf/iclr/iclr\n" +
  "T1\tICML\tInternational Conference on Machine Learning\t/conf/icml\t/conf/icml/icml\n" +
  "T1\tNeurIPS\tNeural Information Processing Systems\t/conf/nips\t/conf/nips/nips\n" +
  "T2\tCOLT\tConference on Learning Theory\t/conf/colt\t/conf/colt/colt\n" +
  "T3\tALT\tAlgorithmic Learning Theory\t/conf/alt\t/conf/alt/alt\n" +
  "T3\tACML\tAsian Conference on Machine Learning\t/conf/acml\t/conf/acml/acml\n" +
  "T1\tECCV\tEuropean Conference on Computer Vision\t/conf/eccv\t/conf/eccv/eccv\n" +
  "T1\tCVPR\tIEEE/CVF Computer Vision and Pattern Recognition Conference\t/conf/cvpr\t/conf/cvpr/cvpr\n" +
  "T1\tICCV\tIEEE/CVF International Conference on Computer Vision\t/conf/iccv\t/conf/iccv/iccv\n" +
  "T2\tWACV\tIEEE/CVF Winter Conference on Applications of Computer Vision\t/conf/wacv\t/conf/wacv/wacv\n" +
  "T2\tICDAR\tInternational Conference on Document Analysis and Recognition\t/conf/icdar\t/conf/icdar/icdar\n" +
  "T2\tICPR\tInternational Conference on Pattern Recognition\t/conf/icpr\t/conf/icpr/icpr\n" +
  "T3\tACIVS\tAdvanced Concepts for Intelligent Vision Systems\t/conf/acivs\t/conf/acivs/acivs\n" +
  "T3\tACCV\tAsian Conference on Computer Vision\t/conf/accv\t/conf/accv/accv\n" +
  "T3\tACPR\tAsian Conference on Pattern Recognition\t/conf/acpr\t/conf/acpr/acpr\n" +
  "T3\tBMVC\tBritish Machine Vision Conference\t/conf/bmvc\t/conf/bmvc/bmvc\n" +
  "T3\tPRCV\tChinese Conference on Pattern Recognition and Computer Vision\t/conf/prcv\t/conf/prcv/prcv\n" +
  "T3\tFG\tIEEE International Conference on Automatic Face and Gesture Recognition\t/conf/fgr\t/conf/fgr/fgr\n" +
  "T3\tICCP\tIEEE International Conference on Computational Photography\t/conf/iccp\t/conf/iccp/iccp\n" +
  "T3\tICIP\tIEEE International Conference on Image Processing\t/conf/icip\t/conf/icip/icip\n" +
  "T3\t3DV\tInternational Conference on 3D Vision\t/conf/3dim\t/conf/3dim/3dim\n" +
  "T3\tICVS\tInternational Conference on Computer Vision Systems\t/conf/icvs\t/conf/icvs/icvs\n" +
  "T3\tVISAPP\tInternational Conference on Computer Vision Theory and Applications\t/conf/visapp\t/conf/visapp/visapp\n" +
  "T3\tICIAP\tInternational Conference on Image Analysis and Processing\t/conf/iciap\t/conf/iciap/iciap\n" +
  "T3\tICIG\tInternational Conference on Image and Graphics\ticig.csig.org.cn\ticig.csig.org.cn/icig.csig.org.cn\n" +
  "T3\tICMVA\tInternational Conference on Machine Vision and Applications\t/conf/icmva\t/conf/icmva/icmva\n" +
  "T3\tICPRAI\tInternational Conference on Pattern Recognition and Artificial Intelligence\t/conf/icprai\t/conf/icprai/icprai\n" +
  "T3\tICPRAM\tInternational Conference on Pattern Recognition Application and Methods\t/conf/icpram\t/conf/icpram/icpram\n" +
  "T3\tIJCB\tInternational Joint Conference on Biometrics\t/conf/icb\t/conf/icb/icb\n" +
  "T3\tS+SSPR\tJoint IAPR International Workshops on Statistical Techniques in Pattern Recognition and Structural and Syntactic Pattern Recognition\t/conf/sspr\t/conf/sspr/sspr\n" +
  "T1\tACL\tAnnual Meeting of the Association for Computational Linguistics\t/conf/acl\t/conf/acl/acl\n" +
  "T1\tEMNLP\tConference on Empirical Methods in Natural Language Processing\t/conf/emnlp\t/conf/emnlp/emnlp\n" +
  "T2\tINTERSPEECH\tConference of the International Speech Communication Association\t/conf/interspeech\t/conf/interspeech/interspeech\n" +
  "T2\tICASSP\tIEEE International Conference on Acoustics, Speech and Signal Processing\t/conf/icassp\t/conf/icassp/icassp\n" +
  "T2\tCOLING\tInternational Conference on Computational Linguistics\t/conf/coling\t/conf/coling/coling\n" +
  "T2\tNAACL\tNorth American Chapter of the Association for Computational Linguistics\t/conf/naacl\t/conf/naacl/naacl\n" +
  "T3\tNLPCC\tCCF International Conference on Natural Language Processing and Chinese Computing\t/conf/nlpcc\t/conf/nlpcc/nlpcc\n" +
  "T3\tAACL/IJCNLP\tConference of the Asia-Pacific Chapter of the Association for Computational Linguistics / International Joint Conference on Natural\t/conf/aacl\t/conf/aacl/aacl\n" +
  "T3\tEACL\tConference of the European Chapter of the Association for Computational Linguistics\t/conf/eacl\t/conf/eacl/eacl\n" +
  "T3\tCoNLL\tConference on Computational Natural Language Learning\t/conf/conll\t/conf/conll/conll\n" +
  "T1\tSIGKDD\tACM SIGKDD Conference on Knowledge Discovery and Data Mining\t/conf/kdd\t/conf/kdd/kdd\n" +
  "T1\tSIGMOD\t‌ACM SIGMOD International Conference on Management of Data\t/conf/sigmod\t/conf/sigmod/sigmod\n" +
  "T1\tWWW\tACM Web Conference (International Conference on World Wide Web)\t/conf/www\t/conf/www/www\n" +
  "T1\tICDE\tIEEE International Conference on Data Engineering\t/conf/icde\t/conf/icde/icde\n" +
  "T1\tSIGIR\tInternational ACM SIGIR Conference on Research and Development in Information Retrieval\t/conf/sigir\t/conf/sigir/sigir\n" +
  "T1\tVLDB\tInternational Conference on Very Large Data Bases\t/conf/vldb\t/conf/vldb/vldb\n" +
  "T2\tRecSys\tACM Conference on Recommender Systems\t/conf/recsys\t/conf/recsys/recsys\n" +
  "T2\tCIKM\tACM International Conference on Information and Knowledge Management\t/conf/cikm\t/conf/cikm/cikm\n" +
  "T2\tWSDM\tACM International Conference on Web Search and Data Mining\t/conf/wsdm\t/conf/wsdm/wsdm\n" +
  "T2\tPODS\tACM SIGMOD-SIGACT-SIGAI Symposium on Principles of Database Systems\t/conf/pods\t/conf/pods/pods\n" +
  "T2\tCIDR\tConference on Innovative Data Systems Research\t/conf/cidr\t/conf/cidr/cidr\n" +
  "T2\tDCC\tData Compression Conference\t/conf/dcc\t/conf/dcc/dcc\n" +
  "T2\tECML-PKDD\tEuropean Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases\tecmlpkdd.org\tecmlpkdd.org/ecmlpkdd.org\n" +
  "T2\tICDM\tIEEE International Conference on Data Mining\t/conf/icdm\t/conf/icdm/icdm\n" +
  "T2\tISWC\tInternational Semantic Web Conference\t/conf/semweb\t/conf/semweb/semweb\n" +
  "T2\tDASFAA\tInternational Conference on Database Systems for Advanced Applications\t/conf/dasfaa\t/conf/dasfaa/dasfaa\n" +
  "T2\tICDT\tInternational Conference on Database Theory\t/conf/icdt\t/conf/icdt/icdt\n" +
  "T2\tEDBT\tInternational Conference on Extending Database Technology\t/conf/edbt\t/conf/edbt/edbt\n" +
  "T2\tKR\tInternational Conference on Principles of Knowledge Representation and Reasoning\t/conf/kr\t/conf/kr/kr\n" +
  "T2\tSDM\tSIAM International Conference on Data Mining\t/conf/sdm\t/conf/sdm/sdm\n" +
  "T2\tICWSM\tThe International AAAI Conference on Web and Social Media\t/conf/icwsm\t/conf/icwsm/icwsm\n" +
  "T3\tSIGIR-AP\tACM SIGIR Conference on Research and Development in Information Retrieval in the Asia Pacific Region\t/conf/sigir-ap\t/conf/sigir-ap/sigir-ap\n" +
  "T3\tAPWeb\tAsia Pacific Web Conference\t/conf/apweb\t/conf/apweb/apweb\n" +
  "T3\tECIR\tEuropean Conference on Information Retrieval\t/conf/ecir\t/conf/ecir/ecir\n" +
  "T3\tESWC\tExtended Semantic Web Conference\t/conf/esws\t/conf/esws/esws\n" +
  "T3\tADMA\tInternational Conference on Advanced Data Mining and Applications\t/conf/adma\t/conf/adma/adma\n" +
  "T3\tDEXA\tInternational Conference on Database and Expert System Applications\t/conf/dexa\t/conf/dexa/dexa\n" +
  "T3\tKSEM\tInternational Conference on Knowledge Science, Engineering and Management\t/conf/ksem\t/conf/ksem/ksem\n" +
  "T3\tMDM\tInternational Conference on Mobile Data Management\t/conf/mdm\t/conf/mdm/mdm\n" +
  "T3\tSSDBM\tInternational Conference on Scientific and Statistical Database Management\t/conf/ssdbm\t/conf/ssdbm/ssdbm\n" +
  "T3\tSEKE\tInternational Conference on Software Engineering and Knowledge Engineering\t/conf/seke\t/conf/seke/seke\n" +
  "T3\tWAIM\tInternational Conference on Web Age Information Management\t/conf/waim\t/conf/waim/waim\n" +
  "T3\tSSTD\tInternational Symposium on Spatial and Temporal Databases\t/conf/ssd\t/conf/ssd/ssd\n" +
  "T3\tWebDB\tInternational Workshop on Web and Databases\t/conf/webdb\t/conf/webdb/webdb\n" +
  "T3\tPAKDD\tPacific-Asia Conference on Knowledge Discovery and Data Mining\t/conf/pakdd\t/conf/pakdd/pakdd\n" +
  "T3\tWISE\tWeb Information Systems Engineering\t/conf/wise\t/conf/wise/wise\n" +
  "T1\tCHI\tACM Conference on Human Factors in Computing Systems\t/conf/chi\t/conf/chi/chi\n" +
  "T1\tACM MM\tACM International Conference on Multimedia\t/conf/mm\t/conf/mm/mm\n" +
  "T1\tSIGGRAPH\tACM Special Interest Group on Computer Graphics\t/conf/siggraph\t/conf/siggraph/siggraph\n" +
  "T1\tVR\tIEEE Conference on Virtual Reality and 3D User Interfaces\t/conf/vr\t/conf/vr/vr\n" +
  "T1\tIEEE VIS\tIEEE Visualization Conference\t/conf/visualization\t/conf/visualization/visualization\n" +
  "T2\tIUI\tACM International Conference on Intelligent User Interfaces\t/conf/iui\t/conf/iui/iui\n" +
  "T2\tITS\tACM International Conference on Interactive Tabletops and Surfaces\t/conf/tabletop\t/conf/tabletop/tabletop\n" +
  "T2\tSCA\tACM SIGGRAPH/Eurographics Symposium on Computer Animation\t/conf/sca\t/conf/sca/sca\n" +
  "T2\tI3D\tACM SIGGRAPH Symposium on Interactive 3D Graphics and Games\t/conf/si3d\t/conf/si3d/si3d\n" +
  "T2\tEUROGRAPHICS\tAnnual Conference of the European Association for Computer Graphics\t/conf/eurographics\t/conf/eurographics/eurographics\n" +
  "T2\tEuroVis\tEurographics Conference on Visualization\t/conf/vissym\t/conf/vissym/vissym\n" +
  "T2\tSGP\tEurographics Symposium on Geometry Processing\t/conf/sgp\t/conf/sgp/sgp\n" +
  "T2\tEGSR\tEurographics Symposium on Rendering\t/conf/rt\t/conf/rt/rt\n" +
  "T2\tECSCW\tEuropean Conference on Computer Supported Cooperative Work\t/conf/ecscw\t/conf/ecscw/ecscw\n" +
  "T2\tHAPTICS\tInternational Symposium on Haptic Interfaces for Virtual Environment and Teleoperator Systems\t/conf/haptics\t/conf/haptics/haptics\n" +
  "T2\tICME\tIEEE International Conference on Multimedia & Expo\t/conf/icmcs\t/conf/icmcs/icmcs\n" +
  "T2\tISMAR\tInternational Symposium on Mixed and Augmented Reality\t/conf/ismar\t/conf/ismar/ismar\n" +
  "T2\tPG\tPacific Conference on Computer Graphics and Applications\t/conf/pg\t/conf/pg/pg\n" +
  "T2\tSPM\tSymposium on Solid and Physical Modeling\t/spm-conferences\t/spm-conferences/spm-conferences\n" +
  "T3\tDIS\tACM Designing Interactive Systems\t/conf/ACMdis\t/conf/ACMdis/ACMdis\n" +
  "T3\tIDC\tACM Interaction Design and Children\t/conf/acmidc\t/conf/acmidc/acmidc\n" +
  "T3\tICMI\tACM International Conference on Multimodal Interaction\t/conf/icmi\t/conf/icmi/icmi\n" +
  "T3\tMM Asia\tACM Multimedia Asia\t/conf/mmasia\t/conf/mmasia/mmasia\n" +
  "T3\tVRST\tACM Symposium on Virtual Reality Software and Technology\t/conf/vrst\t/conf/vrst/vrst\n" +
  "T3\tCVM\tComputational Visual Media\t/conf/cvm\t/conf/cvm/cvm\n" +
  "T3\tCGI\tComputer Graphics International\t/conf/cgi\t/conf/cgi/cgi\n" +
  "T3\tGMP\tGeometric Modeling and Processing\t/conf/gmp\t/conf/gmp/gmp\n" +
  "T3\tGI\tGraphics Interface\t/conf/graphicsinterface\t/conf/graphicsinterface/graphicsinterface\n" +
  "T3\tUIC\tIEEE International Conference on Ubiquitous Intelligence and Computing\t/conf/uic\t/conf/uic/uic\n" +
  "T3\tPacificVis\tIEEE Pacific Visualization Symposium\t/conf/pacificvis\t/conf/pacificvis/pacificvis\n" +
  "T3\tWHC\tIEEE World Haptics Conference\t/conf/haptics\t/conf/haptics/haptics\n" +
  "T3\tINTERACT\tIFIP TC13 Conference on Human-Computer Interaction\t/conf/interact\t/conf/interact/interact\n" +
  "T3\tASSETS\tInternational ACM SIGACCESS Conference on Computers and Accessibility\t/conf/assets\t/conf/assets/assets\n" +
  "T3\tCASA\tInternational Conference on Computer Animation and Social Agents\t/conf/ca\t/conf/ca/ca\n" +
  "T3\tCAD/Graphics\tInternational Conference on Computer-Aided Design and Computer Graphics\t/conf/cadgraphics\t/conf/cadgraphics/cadgraphics\n" +
  "T3\tMobiQuitous\tInternational Conference on Mobile and Ubiquitous Systems: Computing, Networking and Services\t/conf/mobiquitous\t/conf/mobiquitous/mobiquitous\n" +
  "T3\tMMM\tInternational Conference on Multimedia Modeling\t/conf/mmm\t/conf/mmm/mmm\n" +
  "T3\tICVRV\tInternational Conference on Virtual Reality and Visualization\twww.icvrv.org\twww.icvrv.org/www.icvrv.org\n" +
  "T3\tAVI\tInternational Working Conference on Advanced Visual Interfaces\t/conf/avi\t/conf/avi/avi\n" +
  "T3\tSMI\tShape Modeling International\t/conf/smi\t/conf/smi/smi\n" +
  "T3\tVRIPHYS\tVirtual Reality Interactions and Physical Simulations\t/conf/vriphys\t/conf/vriphys/vriphys\n" +
  "T1\tRSS\tRobotics: Science and Systems\t/conf/rss\t/conf/rss/rss\n" +
  "T1\tICRA\tThe International Conference on Robotics and Automation\t/conf/icra\t/conf/icra/icra\n" +
  "T2\tCoRL\tConference on Robot Learning\t/conf/corl\t/conf/corl/corl\n" +
  "T2\tIROS\tIEEE/RSJ International Conference on Intelligent Robots and Systems\t/conf/iros\t/conf/iros/iros\n" +
  "T2\tAAMAS\tInternational Conference on Autonomous Agents and Multiagent Systems\twww.ifaamas.org\twww.ifaamas.org/www.ifaamas.org\n" +
  "T3\tCYBER\tIEEE International Conference on CYBER Technology in Automation, Control and Intelligent Systems\tieee-cyber.org\tieee-cyber.org/ieee-cyber.org\n" +
  "T1\tISCA\tACM/IEEE International Symposium on Computer Architecture\t/conf/isca\t/conf/isca/isca\n" +
  "T1\tMICRO\tIEEE/ACM International Symposium on Microarchitecture\t/conf/micro\t/conf/micro/micro\n" +
  "T2\tASPLOS\tACM International Conference on Architectural Support for Programming Languages and Operating Systems\t/conf/asplos\t/conf/asplos/asplos\n" +
  "T2\tISSCC\tIEEE International Solid-State Circuits Conference\t/conf/isscc\t/conf/isscc/isscc\n" +
  "T2\tHPCA\tInternational Symposium on High-Performance Computer Architecture\t/conf/hpca\t/conf/hpca/hpca\n" +
  "T2\tVLSIC\tSymposium on VLSI Technology and Circuits\t/conf/vlsic\t/conf/vlsic/vlsic\n" +
  "T3\tA-SSCC\tAsian Solid-State Circuits Conference\t/conf/asscc\t/conf/asscc/asscc\n" +
  "T3\tHOT CHIPS\tHot Chips Symposium\t/conf/hotchips\t/conf/hotchips/hotchips\n" +
  "T3\tAIES\tAAAI/ACM Conference on AI, Ethics, and Society\t/conf/aies\t/conf/aies/aies\n" +
  "T3\tAIESD\tInternational Conference on AI Ethics and Sustainable Development\t/ai-ethics-and-sustainable-development\t/ai-ethics-and-sustainable-development/ai-ethics-and-sustainable-development\n" +
  "T1\tTOIS\tACM Transactions on Information Systems\t/journals/tois\t/journals/tois/tois\n" +
  "T1\tAIJ\tArtificial Intelligence\t/journals/ai\t/journals/ai/ai\n" +
  "T1\tEngineering\tEngineering\t/journal/engineering\t/journal/engineering/engineering\n" +
  "T1\tT-CYB\tIEEE Transactions on Cybernetics\t/journals/tcyb\t/journals/tcyb/tcyb\n" +
  "T1\tTEVC\tIEEE Transactions on Evolutionary Computation\t/journals/tec\t/journals/tec/tec\n" +
  "T1\tTNNLS\tIEEE Transactions on Neural Networks and Learning Systems\t/journals/tnn\t/journals/tnn/tnn\n" +
  "T1\tNSR\tNational Science Review\t/nsr\t/nsr/nsr\n" +
  "T1\t\tNature Communications\t/ncomms\t/ncomms/ncomms\n" +
  "T1\tNMI\tNature Machine Intelligence\t/natmachintell\t/natmachintell/natmachintell\n" +
  "T1\tPNAS\tProceedings of the National Academy of Sciences\t/journals/pnas\t/journals/pnas/pnas\n" +
  "T1\tProc. IEEE\tProceedings of the IEEE\t/journals/pieee\t/journals/pieee/pieee\n" +
  "T1\tSCIS\tScience China Information Sciences\t/journal/11432\t/journal/11432/11432\n" +
  "T2\tCSUR\tACM Computing Surveys\t/journals/csur\t/journals/csur/csur\n" +
  "T2\tTIST\tACM Transactions on Intelligent Systems and Technology\t/journals/tist\t/journals/tist/tist\n" +
  "T2\t\tArtificial Intelligence Review\t/journal/10462\t/journal/10462/10462\n" +
  "T2\tCAAI AIR\tCAAI Artificial Intelligence Research\t/journal/2097-194X\t/journal/2097-194X/2097-194X\n" +
  "T2\tCAAI TRIT\tCAAI Transactions on Intelligence Technology\t/journals/caaitrit\t/journals/caaitrit/caaitrit\n" +
  "T2\tDSS\tDecision Support Systems\t/journals/dss\t/journals/dss/dss\n" +
  "T2\tEJOR\tEuropean Journal of Operational Research\t/journals/eor\t/journals/eor/eor\n" +
  "T2\tECJ\tEvolutionary Computation\t/journals/ec\t/journals/ec/ec\n" +
  "T2\tFCS\tFrontiers of Computer Science\t/fcs/EN\t/fcs/EN/EN\n" +
  "T2\tFITEE\tFrontiers of Information Technology & Electronic Engineering\t/journal/11714\t/journal/11714/11714\n" +
  "T2\tCIM\tIEEE Computational Intelligence Magazine\t/journals/cim\t/journals/cim/cim\n" +
  "T2\tJSTSP\tIEEE Journal of Selected Topics in Signal Processing\t/journals/jstsp\t/journals/jstsp/jstsp\n" +
  "T2\tSPM\tIEEE Signal Processing Magazine\t/journals/spm\t/journals/spm/spm\n" +
  "T2\tT-BIOM\tIEEE Transactions on Biometrics, Behavior, and Identity Science\t/journals/tbbis\t/journals/tbbis/tbbis\n" +
  "T2\tTETCI\tIEEE Transactions on Emerging Topics in Computational Intelligence\t/journals/tetci\t/journals/tetci/tetci\n" +
  "T2\tTFS\tIEEE Transactions on Fuzzy Systems\t/journals/tfs\t/journals/tfs/tfs\n" +
  "T2\tTSP\tIEEE Transactions on Signal Processing\t/journals/tsp\t/journals/tsp/tsp\n" +
  "T2\t\tInformation Fusion\t/journals/inffus\t/journals/inffus/inffus\n" +
  "T2\tIJAR\tInternational Journal of Approximate Reasoning\t/journal/international-journal-of-approximate-reasoning\t/journal/international-journal-of-approximate-reasoning/international-journal-of-approximate-reasoning\n" +
  "T2\tIJNS\tInternational Journal of Neural Systems\t/journals/ijns\t/journals/ijns/ijns\n" +
  "T2\tJAIR\tJournal of Artificial Intelligence Research\t/journals/jair\t/journals/jair/jair\n" +
  "T2\tJACM\tJournal of the ACM\t/journals/jacm\t/journals/jacm/jacm\n" +
  "T2\tMIR\tMachine Intelligence Research\t/journal/11633\t/journal/11633/11633\n" +
  "T2\tM3AS\tMathematical models and Methods in Applied Sciences\t/worldscinet/m3as\t/worldscinet/m3as/m3as\n" +
  "T2\t\tNeural Computation\t/neco\t/neco/neco\n" +
  "T2\t\tNeural Networks\t/journals/nn\t/journals/nn/nn\n" +
  "T2\t\tNeurocomputing\t/journals/ijon\t/journals/ijon/ijon\n" +
  "T2\t\tSignal Processing\t/journals/sigpro\t/journals/sigpro/sigpro\n" +
  "T2\t\tSwarm and Evolutionary Computation\t/journals/swevo\t/journals/swevo/swevo\n" +
  "T3\t\tAdvanced Intelligent Systems\t/journals/aisy\t/journals/aisy/aisy\n" +
  "T3\t\tApplied Soft Computing\t/journals/asc\t/journals/asc/asc\n" +
  "T3\t\tComplex & Intelligent Systems\t/journal/40747\t/journal/40747/40747\n" +
  "T3\tCGTA\tComputational Geometry: Theory and Applications\t/journals/comgeo\t/journals/comgeo/comgeo\n" +
  "T3\t\tComputational Intelligence\t/journals/ci\t/journals/ci/ci\n" +
  "T3\tDSP\tDigital Signal Processing\t/journals/dsp\t/journals/dsp/dsp\n" +
  "T3\tDCG\tDiscrete & Computational Geometry\t/journals/dcg\t/journals/dcg/dcg\n" +
  "T3\t\tEngineering Optimization\t/journals/geno20\t/journals/geno20/geno20\n" +
  "T3\tJASP\tEURASIP Journal on Advances in Signal Processing\t/journals/ejasp\t/journals/ejasp/ejasp\n" +
  "T3\tFODM\tFuzzy Optimization and Decision Making\t/journals/fodm\t/journals/fodm/fodm\n" +
  "T3\tIFSA\tFuzzy Sets and Systems\t/journals/fss\t/journals/fss/fss\n" +
  "T3\t\tIEEE Intelligent Systems\t/journals/expert\t/journals/expert/expert\n" +
  "T3\tSPL\tIEEE Signal Processing Letters\t/journals/spl\t/journals/spl/spl\n" +
  "T3\tTAI\tIEEE Transactions on Artificial Intelligence\t/journals/tai\t/journals/tai/tai\n" +
  "T3\tITETC\tIEEE Transactions on Emerging Topics in Computing\t/journals/tetc\t/journals/tetc/tetc\n" +
  "T3\t\tIET Signal Processing\t/journals/iet-spr\t/journals/iet-spr/iet-spr\n" +
  "T3\t\tIntelligence\t/journal/intelligence\t/journal/intelligence/intelligence\n" +
  "T3\tIJFS\tInternational Journal of Fuzzy Systems\t/journals/ijfs\t/journals/ijfs/ijfs\n" +
  "T3\tIJIS\tInternational Journal of Intelligent Systems\t/journals/ijis\t/journals/ijis/ijis\n" +
  "T3\tJCS&T\tJournal of Computer Science and Technology\tjcst.ict.ac.cn\tjcst.ict.ac.cn/jcst.ict.ac.cn\n" +
  "T3\tJIIS\tJournal of Intelligent Information Systems\t/journal/10844\t/journal/10844/10844\n" +
  "T3\tMPC\tMathematical Programming Computation\t/journals/mpc\t/journals/mpc/mpc\n" +
  "T3\tMSSP\tMultidimensional Systems and Signal Processing\t/journals/mssp\t/journals/mssp/mssp\n" +
  "T3\t\tNatural Computing\t/journals/nc\t/journals/nc/nc\n" +
  "T3\t\tNetwork-Computation in Neural Systems\t/journals/inet20\t/journals/inet20/inet20\n" +
  "T1\tTGRS\tIEEE Transactions on Geoscience and Remote Sensing\t/journals/tgrs\t/journals/tgrs/tgrs\n" +
  "T1\tTMI\tIEEE Transactions on Medical Imaging\t/journals/tmi\t/journals/tmi/tmi\n" +
  "T1\t\tNature Human Behaviour\t/nathumbehav\t/nathumbehav/nathumbehav\n" +
  "T1\tRSE\tRemote Sensing of  Environment\t/rse\t/rse/rse\n" +
  "T2\t\tAdvanced Engineering Informatics\t/journals/aei\t/journals/aei/aei\n" +
  "T2\t\tBioinformatics\t/journals/bioinformatics\t/journals/bioinformatics/bioinformatics\n" +
  "T2\t\tGeoInformatica\t/journal/10707\t/journal/10707/10707\n" +
  "T2\tGRSL\tIEEE Geoscience and Remote Sensing Letters\t/journals/lgrs\t/journals/lgrs/lgrs\n" +
  "T2\tGRSM\tIEEE Geoscience and Remote Sensing Magazine\t/publications/geoscience-and-remote-sensing-magazine\t/publications/geoscience-and-remote-sensing-magazine/geoscience-and-remote-sensing-magazine\n" +
  "T2\tTII\tIEEE Transactions on Industrial Informatics\t/journals/tii\t/journals/tii/tii\n" +
  "T2\tTITS\tIEEE Transactions on Intelligent Transportation Systems\t/journals/tits\t/journals/tits/tits\n" +
  "T2\tP&RS\tISPRS Journal of Photogrammetry and Remote Sensing\t/journal/isprs-journal-of-photogrammetry-and-remote-sensing\t/journal/isprs-journal-of-photogrammetry-and-remote-sensing/isprs-journal-of-photogrammetry-and-remote-sensing\n" +
  "T2\tMedIA\tMedical Image Analysis\t/journal/medical-image-analysis\t/journal/medical-image-analysis/medical-image-analysis\n" +
  "T2\t\tRemote Sensing\t/journals/remotesensing\t/journals/remotesensing/remotesensing\n" +
  "T3\tTIOT\tACM Transactions on Internet of Things\t/journal/tiot\t/journal/tiot/tiot\n" +
  "T3\t\tApplied Intelligence\t/journals/apin\t/journals/apin/apin\n" +
  "T3\t\tArtificial Intelligence in Medicine\t/artificial-intelligence-in-medicine\t/artificial-intelligence-in-medicine/artificial-intelligence-in-medicine\n" +
  "T3\tALife\tArtificial Life\t/journals/alife\t/journals/alife/alife\n" +
  "T3\t\tBiocybernetics and Biomedical Engineering\t/journal/biocybernetics-and-biomedical-engineering\t/journal/biocybernetics-and-biomedical-engineering/biocybernetics-and-biomedical-engineering\n" +
  "T3\t\tBiomedical Signal Processing and Control\t/journals/bspc\t/journals/bspc/bspc\n" +
  "T3\tCJRS\tCanadian Journal of Remote Sensing\t/journals/ujrs20\t/journals/ujrs20/ujrs20\n" +
  "T3\t\tConnection Science\t/journals/connection\t/journals/connection/connection\n" +
  "T3\tEAAI\tEngineering Applications of Artificial Intelligence\t/journals/eaai\t/journals/eaai/eaai\n" +
  "T3\t\tGIScience & Remote Sensing\t/journals/tgrs20\t/journals/tgrs20/tgrs20\n" +
  "T3\tTCBB\tIEEE/ACM Transactions on Computational Biology and Bioinformatics\t/journals/tcbb\t/journals/tcbb/tcbb\n" +
  "T3\t\tIEEE Internet of  Things Journal\tieee-iotj.org\tieee-iotj.org/ieee-iotj.org\n" +
  "T3\tJ-STARS\tIEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing\t/journals/staeors\t/journals/staeors/staeors\n" +
  "T3\tTBME\tIEEE Transactions on Biomedical Engineering\t/journals/tbe\t/journals/tbe/tbe\n" +
  "T3\t\tIntegrated Computer-Aided Engineering\t/journals/icae\t/journals/icae/icae\n" +
  "T3\tIJAIED\tInternational Journal of Artificial Intelligence in Education\t/journals/aiedu\t/journals/aiedu/aiedu\n" +
  "T3\tIJRS\tInternational Journal of  Remote Sensing\t/journals/tres20\t/journals/tres20/tres20\n" +
  "T3\tIoT\tInternet of  Things\t/journal/internet-of-things\t/journal/internet-of-things/internet-of-things\n" +
  "T3\tJARS\tJournal of Applied Remote Sensing\t/journals/journal-of-applied-remote-sensing\t/journals/journal-of-applied-remote-sensing/journal-of-applied-remote-sensing\n" +
  "T3\tJORS\tJournal of the Operational Research Society\t/journals/jors\t/journals/jors/jors\n" +
  "T3\tPE&RS\tPhotogrammetric Engineering and Remote Sensing\t/asprs-publications/pers\t/asprs-publications/pers/pers\n" +
  "T3\t\tScientific Data\t/journals/scidata\t/journals/scidata/scidata\n" +
  "T3\tWI\tWeb Intelligence\t/journals/wias\t/journals/wias/wias\n" +
  "T1\t\tNature Neuroscience\t/neuro\t/neuro/neuro\n" +
  "T1\t\tNature Reviews Neuroscience\t/nrn\t/nrn/nrn\n" +
  "T1\tTiCS\tTrends in Cognitive Sciences\t/trends/cognitive-sciences\t/trends/cognitive-sciences/cognitive-sciences\n" +
  "T2\t\tAnnual Review of Neuroscience\t/journal/neuro\t/journal/neuro/neuro\n" +
  "T2\tBBS\tBehavioral and Brain Sciences\t/journals/behavioral-and-brain-sciences\t/journals/behavioral-and-brain-sciences/behavioral-and-brain-sciences\n" +
  "T2\t\tBrain, Behavior, and Immunity\t/journal/brain-behavior-and-immunity\t/journal/brain-behavior-and-immunity/brain-behavior-and-immunity\n" +
  "T2\tTNSRE\tIEEE Transactions on Neural Systems and Rehabilitation Engineering\t/tnsre\t/tnsre/tnsre\n" +
  "T3\tBIT\tBehaviour & Information Technology\t/journals/behaviourIT\t/journals/behaviourIT/behaviourIT\n" +
  "T3\t\tCognitive Computation\t/journals/cogcom\t/journals/cogcom/cogcom\n" +
  "T3\tTCDS\tIEEE Transactions on Cognitive and Developmental Systems\t/journals/tamd\t/journals/tamd/tamd\n" +
  "T3\t\tJournal of Neural Engineering\t/journal/1741-2552\t/journal/1741-2552/1741-2552\n" +
  "T3\t\tMinds and Machines\t/journals/mima\t/journals/mima/mima\n" +
  "T1\tJMLR\tJournal of Machine Learning Research\t/journals/jmlr\t/journals/jmlr/jmlr\n" +
  "T2\tMLJ\tMachine Learning\t/journals/ml\t/journals/ml/ml\n" +
  "T3\tIJMLC\tInternational Journal of Machine Learning and Cybernetics\t/journals/mlc\t/journals/mlc/mlc\n" +
  "T3\tMLST\tMachine Learning: Science and Technology\t/journals/mlst\t/journals/mlst/mlst\n" +
  "T3\tTMLR\tTransactions on Machine Learning Research\t/journals/tmlr\t/journals/tmlr/tmlr\n" +
  "T1\tTIP\tIEEE Transactions on Image Processing\t/journals/tip\t/journals/tip/tip\n" +
  "T1\tTPAMI\tIEEE Transactions on Pattern Analysis and Machine Intelligence\t/journals/pami\t/journals/pami/pami\n" +
  "T1\tIJCV\tInternational Journal of Computer Vision\t/journals/ijcv\t/journals/ijcv/ijcv\n" +
  "T2\tCVIU\tComputer Vision and Image Understanding\t/journals/cviu\t/journals/cviu/cviu\n" +
  "T2\tTCSVT\tIEEE Transactions on Circuits and Systems for Video Technology\t/journals/tcsv\t/journals/tcsv/tcsv\n" +
  "T2\tTCI\tIEEE Transactions on Computational Imaging\t/journals/tci\t/journals/tci/tci\n" +
  "T2\tPRL\tPattern Recognition Letters\t/journals/prl\t/journals/prl/prl\n" +
  "T2\tPRJ\tPattern Recognition\t/journals/pr\t/journals/pr/pr\n" +
  "T3\tJIVP\tEURASIP Journal on Image and Video Processing\t/journals/ejivp\t/journals/ejivp/ejivp\n" +
  "T3\tIET-BMT\tIET Biometrics\t/journals/iet-bmt\t/journals/iet-bmt/iet-bmt\n" +
  "T3\tIET-CVI\tIET Computer Vision\t/journals/iet-cvi\t/journals/iet-cvi/iet-cvi\n" +
  "T3\tIET-IPR\tIET Image Processing\t/journals/iet-ipr\t/journals/iet-ipr/iet-ipr\n" +
  "T3\tIMAVIS\tImage and Vision Computing\t/journals/ivc\t/journals/ivc/ivc\n" +
  "T3\tIJPRAI\tInternational Journal of Pattern Recognition and Artificial Intelligence\t/journals/ijprai\t/journals/ijprai/ijprai\n" +
  "T3\tIJDAR\tInternational Journal on Document Analysis and Recognition\t/journals/ijdar\t/journals/ijdar/ijdar\n" +
  "T3\tJEI\tJournal of Electronic Imaging\t/journals/jei\t/journals/jei/jei\n" +
  "T3\tJMIV\tJournal of Mathematical Imaging and Vision\t/journals/jmiv\t/journals/jmiv/jmiv\n" +
  "T3\tJRTIP\tJournal of Real-Time Image Processing\t/journals/jrtip\t/journals/jrtip/jrtip\n" +
  "T3\t\tJournal of Signal Processing, Systems for Signal Image and Video Processing\t/journal/11265\t/journal/11265/11265\n" +
  "T3\tJVCIR\tJournal of Visual Communication and Image Representation\t/journals/jvcir\t/journals/jvcir/jvcir\n" +
  "T3\tMVA\tMachine Vision and Applications\t/journals/mva\t/journals/mva/mva\n" +
  "T3\tPAA\tPattern Analysis and Applications\t/journals/paa\t/journals/paa/paa\n" +
  "T3\tSIIMS\tSIAM Journal on Imaging Sciences\t/journals/siamis\t/journals/siamis/siamis\n" +
  "T3\t\tSignal, Image and Video Processing\t/journals/sivp\t/journals/sivp/sivp\n" +
  "T3\tSPIC\tSignal Processing: Image Communication\t/journals/spic\t/journals/spic/spic\n" +
  "T3\tTVC\tThe Visual Computer\t/journals/vc\t/journals/vc/vc\n" +
  "T3\t\tVisual Intelligence\t/journal/44267\t/journal/44267/44267\n" +
  "T1\tCL\tComputational Linguistics\t/journals/coling\t/journals/coling/coling\n" +
  "T1\tTASLP\tIEEE/ACM Transactions on Audio, Speech and Language Processing\t/journals/taslp\t/journals/taslp/taslp\n" +
  "T2\t\tSpeech Communication\t/journals/speech\t/journals/speech/speech\n" +
  "T2\tTACL\tTransactions of the Association for Computational Linguistics\t/journals/tacl\t/journals/tacl/tacl\n" +
  "T3\tTALLIP\tACM Transactions on Asian and Low-Resource Language Information Processing\t/journals/talip\t/journals/talip/talip\n" +
  "T3\tCSL\tComputer Speech & Language\t/journals/csl\t/journals/csl/csl\n" +
  "T3\tNLE\tNatural Language Engineering\t/journals/nle\t/journals/nle/nle\n" +
  "T1\tTODS\tACM Transactions on Database Systems\t/journals/tods\t/journals/tods/tods\n" +
  "T1\tTKDE\tIEEE Transactions on Knowledge and Data Engineering\t/journals/tkde\t/journals/tkde/tkde\n" +
  "T1\tVLDBJ\tThe VLDB Journal\t/journals/vldb\t/journals/vldb/vldb\n" +
  "T2\tTKDD\tACM Transactions on Knowledge Discovery from Data\t/journals/tkdd\t/journals/tkdd/tkdd\n" +
  "T2\tTWEB\tACM Transactions on the Web\t/journals/tweb\t/journals/tweb/tweb\n" +
  "T2\tDKE\tData & Knowledge Engineering\t/journals/dke\t/journals/dke/dke\n" +
  "T2\tDMKD\tData Mining and Knowledge Discovery\t/journals/datamine\t/journals/datamine/datamine\n" +
  "T2\tEJIS\tEuropean Journal of Information Systems\t/journals/ejis\t/journals/ejis/ejis\n" +
  "T2\t\tFoundations and Trends in Information Retrieval\t/journals/ftir\t/journals/ftir/ftir\n" +
  "T2\tIPM\tInformation Processing and Management\t/journals/ipm\t/journals/ipm/ipm\n" +
  "T2\t\tInformation Systems\t/journals/is\t/journals/is/is\n" +
  "T2\tJASIST\tJournal of the Association for Information Science and Technology\t/journals/jasis\t/journals/jasis/jasis\n" +
  "T2\tJWS\tJournal of Web Semantics\t/journals/ws\t/journals/ws/ws\n" +
  "T2\tKAIS\tKnowledge and Information Systems\t/journals/kais\t/journals/kais/kais\n" +
  "T2\tKBS\tKnowledge-Based Systems\t/journals/kbs\t/journals/kbs/kbs\n" +
  "T3\t\tData Intelligence\t/dint\t/dint/dint\n" +
  "T3\tDSE\tData Science and Engineering\t/journals/dase\t/journals/dase/dase\n" +
  "T3\t\tExpert Systems\t/journals/es\t/journals/es/es\n" +
  "T3\tESWA\tExpert Systems with Applications\t/journals/eswa\t/journals/eswa/eswa\n" +
  "T3\tTBD\tIEEE Transactions on BIG Data\t/journals/tbd\t/journals/tbd/tbd\n" +
  "T3\tTCSS\tIEEE Transactions on Computational Social Systems\t/journals/tcss\t/journals/tcss/tcss\n" +
  "T3\tI&M\tInformation & Management\t/journals/iam\t/journals/iam/iam\n" +
  "T3\tIPL\tInformation Processing Letters\t/journals/ipl\t/journals/ipl/ipl\n" +
  "T3\t\tInformation Retrieval Journal\t/journals/ir\t/journals/ir/ir\n" +
  "T3\t\tInformation Systems Frontiers\t/journals/isf\t/journals/isf/isf\n" +
  "T3\tIDA\tIntelligent Data Analysis\t/journals/ida\t/journals/ida/ida\n" +
  "T3\tIJKM\tInternational Journal of Knowledge Management\t/journals/ijkm\t/journals/ijkm/ijkm\n" +
  "T3\tIJSWIS\tInternational Journal on Semantic Web and Information Systems\t/journals/ijswis\t/journals/ijswis/ijswis\n" +
  "T3\tJDM\tJournal of Database Management\t/journals/jdm\t/journals/jdm/jdm\n" +
  "T3\tJSIS\tThe Journal of Strategic Information Systems\t/journals/jsis\t/journals/jsis/jsis\n" +
  "T1\tTOCHI\tACM Transactions on Computer-Human Interaction\t/journals/tochi\t/journals/tochi/tochi\n" +
  "T1\tTOG\tACM Transactions on Graphics\t/journals/tog\t/journals/tog/tog\n" +
  "T1\tTAFFC\tIEEE Transactions on Affective Computing\t/journals/taffco\t/journals/taffco/taffco\n" +
  "T1\tTMM\tIEEE Transactions on Multimedia\t/journals/tmm\t/journals/tmm/tmm\n" +
  "T1\tTVCG\tIEEE Transactions on Visualization and Computer Graphics\t/journals/tvcg\t/journals/tvcg/tvcg\n" +
  "T2\tTOMM\tACM Transactions on Multimedia Computing, Communications and Applications\t/journals/tomccap\t/journals/tomccap/tomccap\n" +
  "T2\tCVM\tComputational Visual Media\t/journals/cvm\t/journals/cvm/cvm\n" +
  "T2\tCAD\tComputer-Aided Design\t/journals/cad\t/journals/cad/cad\n" +
  "T2\t\tComputer Aided Geometric Design\t/journals/cagd\t/journals/cagd/cagd\n" +
  "T2\tCGF\tComputer Graphics Forum\t/journals/cgf\t/journals/cgf/cgf\n" +
  "T2\tCSCW\tComputer Supported Cooperative Work\t/journals/cscw\t/journals/cscw/cscw\n" +
  "T2\tHCI\tHuman-Computer Interaction\t/journals/hhci\t/journals/hhci/hhci\n" +
  "T2\tTHMS\tIEEE Transactions on Human-Machine Systems\t/journals/thms\t/journals/thms/thms\n" +
  "T2\tIwC\tInteracting with Computers\t/journals/iwc\t/journals/iwc/iwc\n" +
  "T2\tIJHCI\tInternational Journal of  Human-Computer Interaction\t/journals/ijhci\t/journals/ijhci/ijhci\n" +
  "T2\tIJHCS\tInternational Journal of  Human Computer Studies\t/journals/ijmms\t/journals/ijmms/ijmms\n" +
  "T2\tUMUAI\tUser Modeling and User-Adapted Interaction\t/journals/umuai\t/journals/umuai/umuai\n" +
  "T3\tTiiS\tACM Transactions on Interactive Intelligent Systems\t/journals/tiis\t/journals/tiis/tiis\n" +
  "T3\t\tComputer Animation & Virtual Worlds\t/journals/jvca\t/journals/jvca/jvca\n" +
  "T3\tCG\tComputers & Graphics\t/journals/cg\t/journals/cg/cg\n" +
  "T3\tIJMIR\tInternational Journal of Multimedia Information Retrieval\t/journals/ijmir\t/journals/ijmir/ijmir\n" +
  "T3\t\tMultimedia Systems\t/journals/mms\t/journals/mms/mms\n" +
  "T3\t\tPersonal and Ubiquitous Computing\t/journals/puc\t/journals/puc/puc\n" +
  "T3\tPMC\tPervasive and Mobile Computing\t/journals/percom\t/journals/percom/percom\n" +
  "T3\tHCI\tProceedings of the ACM on Human-Computer Interaction\t/journals/pacmhci\t/journals/pacmhci/pacmhci\n" +
  "T1\tT-RO\tIEEE Transactions on Robotics\t/journals/trob\t/journals/trob/trob\n" +
  "T1\t\tScience Robotics\t/journals/scirobotics\t/journals/scirobotics/scirobotics\n" +
  "T2\t\tAutonomous Agents and Multi-Agent Systems\t/journals/aamas\t/journals/aamas/aamas\n" +
  "T2\tTMECH\tIEEE/ASME Transactions on Mechatronics\t/journals/tmech\t/journals/tmech/tmech\n" +
  "T2\tRA-L\tIEEE Robotics and Automation Letters\t/journals/ral\t/journals/ral/ral\n" +
  "T2\tTSMC\tIEEE Transactions on Systems, Man, and Cybernetics-Systems\t/journals/tsmc\t/journals/tsmc/tsmc\n" +
  "T2\tTVT\tIEEE Transactions on Vehicular Technology\t/journals/tvt\t/journals/tvt/tvt\n" +
  "T2\tIJRR\tInternational Journal of Robotics Research\t/journals/ijrr\t/journals/ijrr/ijrr\n" +
  "T2\t\tJournal of Field Robotics\t/journals/jfr\t/journals/jfr/jfr\n" +
  "T2\tRAS\tRobotics and Autonomous Systems\t/journal/robotics-and-autonomous-systems\t/journal/robotics-and-autonomous-systems/robotics-and-autonomous-systems\n" +
  "T3\tITSM\tIEEE Intelligent Transportation Systems Magazine\t/journals/itsm\t/journals/itsm/itsm\n" +
  "T3\t\tIET Intelligent Transport Systems\t/IET-ITS\t/IET-ITS/IET-ITS\n" +
  "T3\tIJARS\tInternational Journal of Advanced Robotic Systems\t/home/arx\t/home/arx/arx\n" +
  "T3\t\tJournal of Intelligent Manufacturing\t/journals/jim\t/journals/jim/jim\n" +
  "T3\t\tJournal of Intelligent Transportation Systems\t/journals/jits\t/journals/jits/jits\n" +
  "T3\tRIA\tRobotic Intelligence and Automation\t/journal/ria\t/journal/ria/ria\n" +
  "T3\t\tRobotica\t/journals/robotica\t/journals/robotica/robotica\n" +
  "T3\tSI\tSwarm Intelligence\t/journals/swarm\t/journals/swarm/swarm\n" +
  "T1\tJSSC\tIEEE Journal of Solid-State Circuits\t/journals/jssc\t/journals/jssc/jssc\n" +
  "T2\tTCAS-I\tIEEE Transactions on Circuits and System I: Regular Papers\t/journals/tcasI\t/journals/tcasI/tcasI\n" +
  "T3\tTVLSI\tIEEE Transactions on Very Large Scale Integration (VLSI) Systems\tieeexplore.ieee.org\tieeexplore.ieee.org/ieeexplore.ieee.org\n" +
  "T1\tTIFS\tIEEE Transactions on Information Forensics and Security\t/journals/tifs\t/journals/tifs/tifs\n" +
  "T2\tTOPS\tACM Transactions on Privacy and Security\t/journals/tissec\t/journals/tissec/tissec\n" +
  "T2\t\tAI & Society\t/journals/ais\t/journals/ais/ais\n" +
  "T2\t\tArtificial Intelligence and Law\t/journals/ail\t/journals/ail/ail\n" +
  "T2\tTDSC\tIEEE Transactions on Dependable and Secure Computing\t/journals/tdsc\t/journals/tdsc/tdsc\n" +
  "T3\t\tEthics and Information Technology\t/journal/10676\t/journal/10676/10676\n" +
  "T3\t\tJournal of Empirical Research on Human Research Ethics\t/home/jre\t/home/jre/jre\n" +
  "T3\t\tScience and Engineering Ethics\t/journal/11948\t/journal/11948/11948\n" +
  "T1\t\t电子学报\twww.ejournal.org.cn\twww.ejournal.org.cn/www.ejournal.org.cn\n" +
  "T1\t\t计算机学报\tcjc.ict.ac.cn\tcjc.ict.ac.cn/cjc.ict.ac.cn\n" +
  "T1\t\t软件学报\twww.jos.org.cn\twww.jos.org.cn/www.jos.org.cn\n" +
  "T1\t\t自动化学报\twww.aas.net.cn\twww.aas.net.cn/www.aas.net.cn\n" +
  "T1\t\t智能系统学报\ttis.hrbeu.edu.cn\ttis.hrbeu.edu.cn/tis.hrbeu.edu.cn\n" +
  "T1\t\t中国科学: 信息科学\t/SCIS\t/SCIS/SCIS\n" +
  "T2\t\t大数据\twww.j-bigdataresearch.com.cn\twww.j-bigdataresearch.com.cn/www.j-bigdataresearch.com.cn\n" +
  "T2\t\t电子与信息学报\tjeit.ac.cn\tjeit.ac.cn/jeit.ac.cn\n" +
  "T2\t\t机器人\trobot.sia.cn\trobot.sia.cn/robot.sia.cn\n" +
  "T2\t\t计算机辅助设计与图形学学报\twww.jcad.cn\twww.jcad.cn/www.jcad.cn\n" +
  "T2\t\t计算机工程与应用\tcea.ceaj.org\tcea.ceaj.org/cea.ceaj.org\n" +
  "T2\t\t计算机科学\twww.jsjkx.com\twww.jsjkx.com/www.jsjkx.com\n" +
  "T2\t\t计算机科学与探索\tfcst.ceaj.org\tfcst.ceaj.org/fcst.ceaj.org\n" +
  "T2\t\t计算机研究与发展\tcrad.ict.ac.cn\tcrad.ict.ac.cn/crad.ict.ac.cn\n" +
  "T2\t\t控制与决策\tkzyjc.alljournals.cn\tkzyjc.alljournals.cn/kzyjc.alljournals.cn\n" +
  "T2\t\t模式识别与人工智能\t/CN/home\t/CN/home/home\n" +
  "T2\t\t数据分析与知识发现\t/2096-3467/home.shtml\t/2096-3467/home.shtml/home.shtml\n" +
  "T2\t\t图学学报\twww.txxb.com.cn\twww.txxb.com.cn/www.txxb.com.cn\n" +
  "T2\t\t信息与控制\txk.sia.cn\txk.sia.cn/xk.sia.cn\n" +
  "T2\t\t遥感学报\twww.ygxb.ac.cn\twww.ygxb.ac.cn/www.ygxb.ac.cn\n" +
  "T2\t\t智能科学与技术学报\twww.cjist.com.cn\twww.cjist.com.cn/www.cjist.com.cn\n" +
  "T2\t\t中国图象图形学报\tzgtxtx.soripan.net\tzgtxtx.soripan.net/zgtxtx.soripan.net\n" +
  "T2\t\t中文信息学报\tjcip.cipsc.org.cn\tjcip.cipsc.org.cn/jcip.cipsc.org.cn\n" +
  "T2\t\t自然资源遥感\twww.gtzyyg.com\twww.gtzyyg.com/www.gtzyyg.com\n" +
  "T3\t\t集成电路与嵌入式系统\twww.jices.cn\twww.jices.cn/www.jices.cn\n" +
  "T3\t\t机器人技术与应用\trta.robot-china.com\trta.robot-china.com/rta.robot-china.com\n" +
  "T3\t\t计算技术与自动化\t/ch/index.aspx\t/ch/index.aspx/index.aspx\n" +
  "T3\t\t计算机工程\twww.ecice06.com\twww.ecice06.com/www.ecice06.com\n" +
  "T3\t\t计算机工程与科学\tjoces.nudt.edu.cn\tjoces.nudt.edu.cn/joces.nudt.edu.cn\n" +
  "T3\t\t计算机集成制造系统\twww.cims-journal.cn\twww.cims-journal.cn/www.cims-journal.cn\n" +
  "T3\t\t计算机系统应用\twww.c-s-a.org.cn\twww.c-s-a.org.cn/www.c-s-a.org.cn\n" +
  "T3\t\t计算机应用\twww.joca.cn\twww.joca.cn/www.joca.cn\n" +
  "T3\t\t计算机应用研究\twww.arocmag.cn\twww.arocmag.cn/www.arocmag.cn\n" +
  "T3\t\t计算机应用与软件\tshcas.net\tshcas.net/shcas.net\n" +
  "T3\t\t人工智能\taiview.cbpt.cnki.net\taiview.cbpt.cnki.net/aiview.cbpt.cnki.net\n" +
  "T3\t\t时空信息学报\tchrk.cbpt.cnki.net\tchrk.cbpt.cnki.net/chrk.cbpt.cnki.net\n" +
  "T3\t\t数据采集与处理\tsjcj.nuaa.edu.cn\tsjcj.nuaa.edu.cn/sjcj.nuaa.edu.cn\n" +
  "T3\t\t数据与计算发展前沿\twww.jfdc.cnic.cn\twww.jfdc.cnic.cn/www.jfdc.cnic.cn\n" +
  "T3\t\t数智技术研究与应用\tstie.sysu.edu.cn\tstie.sysu.edu.cn/stie.sysu.edu.cn\n" +
  "T3\t\t微电子学与计算机\twdzxyj.ndhx.net\twdzxyj.ndhx.net/wdzxyj.ndhx.net\n" +
  "T3\t\t物联网技术\twww.iotmag.com\twww.iotmag.com/www.iotmag.com\n" +
  "T3\t\t物联网学报\twww.wlwxb.com.cn\twww.wlwxb.com.cn/www.wlwxb.com.cn\n" +
  "T3\t\t系统仿真学报\twww.china-simulation.com\twww.china-simulation.com/www.china-simulation.com\n" +
  "T3\t\t信号处理\tsignal.ejournal.org.cn\tsignal.ejournal.org.cn/signal.ejournal.org.cn\n" +
  "T3\t\t信息安全学报\t/jcs.iie.ac.cn\t/jcs.iie.ac.cn/jcs.iie.ac.cn\n" +
  "T3\t\t信息安全研究\twww.sicris.cn\twww.sicris.cn/www.sicris.cn\n" +
  "T3\t\t遥感技术与应用\twww.rsta.ac.cn\twww.rsta.ac.cn/www.rsta.ac.cn\n" +
  "T3\t\t智能计算机与应用\t/xsqk/list.htm\t/xsqk/list.htm/list.htm\n" +
  "T3\t\t智能制造\t/2096-0581/home.shtml\t/2096-0581/home.shtml/home.shtml\n" +
  "T3\t\t中国数字医学\twww.zgszyx.org.cn\twww.zgszyx.org.cn/www.zgszyx.org.cn\n";


var caaiRankFull = {};
var caaiRankAbbr = {};
var caaiRankDb = {};
var caaiRankUrl = {};
var caaiFullUrl = {};
var caaiAbbrFull = {};
for (x of caaiRankList.split("\n")) {
  y = x.split("\t");
  caaiFullUrl[y[2].toUpperCase()] = y[4];
  if (y[4] != "") {
    caaiRankUrl[y[4]] = y[0];
    caaiRankAbbr[y[4]] = y[1];
    caaiRankFull[y[4]] = y[2];
    caaiRankDb[y[3]] = y[4];
    caaiAbbrFull[y[1]] = y[2].toUpperCase();
  }
}

const copyright = `/**
 * MIT License
 *  
 * Frank Lee (Jiang Li)
 * ------------------------------------------------------
 * Generated by dataGen.js
 * Last updated: ${new Date().toISOString().split("T")[0]}
 */
`;

const fs = require("fs");

// Helper function to write formatted JS files
function writeFormattedJS(filename, objName, data) {
  const content = `${copyright}
caai.${objName} = ${JSON.stringify(data, null, 2)};
`;
  fs.writeFileSync(filename, content, "utf8");
}

// Write all files with consistent formatting and copyright
writeFormattedJS("caaiRankAbbr.js", "rankAbbrName", caaiRankAbbr);
writeFormattedJS("caaiRankFull.js", "rankFullName", caaiRankFull);
writeFormattedJS("caaiRankDb.js", "rankDb", caaiRankDb);
writeFormattedJS("caaiRankUrl.js", "rankUrl", caaiRankUrl);
writeFormattedJS("caaiFullUrl.js", "fullUrl", caaiFullUrl);
writeFormattedJS("caaiAbbrFull.js", "abbrFull", caaiAbbrFull);
