/**
 * Services data registry.
 *
 * Files are grouped by category folder (ecommerce/, magento/, shopify/, …,
 * industry/, resources/our-approach/, resources/pricing-guides/). The folder is
 * just for organization — the flat `slug` field is the URL, regardless of folder.
 *
 * HOW TO ADD A NEW SERVICE PAGE:
 *   1. Create lib/services/<category>/your-slug.js (copy a sibling in that
 *      category, e.g. white-label/white-label-wordpress-development.js, as a template)
 *   2. import it below
 *   3. Add it to MAP
 *   That's it — the route, metadata, and all sections are automatic.
 *
 * HOW TO ADD A NEW SECTION TO ONE PAGE:
 *   1. Build the section component in components/services/
 *   2. Add it to SECTION_RENDERERS in app/[slug]/page.js
 *   3. Add the yourSection key only to the service files that need it — others skip it automatically.
 *
 * HOW TO REORDER SECTIONS ON ONE PAGE:
 *   By default, sections render top-to-bottom in the SAME ORDER their keys
 *   are written in this data file — just reorder the keys (e.g. move
 *   `milestone` above `banner`'s sibling `achievements`) and the page follows.
 *   `getQuote` and `weServe` have no data block, so they default to their
 *   historical positions (after portfolio, and before ceoCta) unless you
 *   add `getQuote: true` / `weServe: true` as keys to place them explicitly.
 *   For full manual control, set `sectionOrder: [...]` to an array of section
 *   keys. The authoritative list of valid keys is SECTION_RENDERERS in
 *   app/[slug]/page.js — any key defined there may be used here. Providing
 *   sectionOrder overrides the key-order behavior entirely.
 *
 * @typedef {Object} ServiceData
 * @property {string} slug
 * @property {string} pageTitle
 * @property {string} metaDescription
 * @property {string[]} [sectionOrder]
 * @property {Object} banner
 * @property {Object} [achievements]
 * @property {Object} [portfolio]
 * @property {Object} [caseStudy]
 * @property {Object} [testimonials]
 * @property {Object} [checkList]
 * @property {Object} [imageText]
 * @property {Object[]} [imageTextBlocks] - array form: renders one image-text section per entry, in place
 * @property {Object} [milestone]
 *
 * Many sections also accept numbered/named variants (e.g. imageTextSecondary,
 * plainTextSecondary, infoBoxTertiary). The authoritative list of valid keys is
 * SECTION_RENDERERS in app/[slug]/page.js.
 * @property {Object} [plainText]
 * @property {Object} [infoBox]
 * @property {Object} [tableCompare]
 * @property {Object} [tableCompareAdvanced]
 * @property {Object} [cta]
 * @property {Object} [topIconBox]
 * @property {Object} [leftIconBox]
 * @property {Object} [processSteps]
 * @property {Object} [information]
 * @property {Object} [faq]
 * @property {Object} [ourClients]
 * @property {Object} [ceoCta]
 */

import { resolveYearTokens } from "../current-year";
import WhiteLabelWordPressDevelopment from "./white-label/white-label-wordpress-development";
import AiInEcommerceSolutions from "./ecommerce/ai-in-ecommerce";
import B2bEcommerceBlinds from "./ecommerce/b2b-ecommerce-blinds";
import EcommerceWebsiteDesignServices from "./ecommerce/ecommerce-web-design";
import EcommerceWebsiteDevelopmentServices from "./ecommerce/ecommerce-web-development";
import HireEcommerceDevelopers from "./ecommerce/hire-ecommerce-developers";
import EcommerceSeoServices from "./ecommerce/ecommerce-seo-services";
import MagentoDevelopment from "./magento/magento-development";
import MagentoDevelopmentBlindsManufacturers from "./magento/magento-development-blinds-manufacturers";
import Magento2Development from "./magento/magento-2-development";
import MagentoWebsiteDesign from "./magento/magento-website-design";
import HireMagento2Migration from "./magento/magento-2-migration";
import HireMagento2Developers from "./magento/hire-magento-2-developers";
import MagentoSeoService from "./magento/magento-seo-service";
import MagentoMaintenance from "./magento/magento-maintenance";
import WordPressDevelopment from "./wordpress/wordpress-development";
import WordPressWebsiteDesign from "./wordpress/wordpress-website-design";
import WordPressVipServices from "./wordpress/wordpress-vip-services";
import HireWordPressDevelopers from "./wordpress/hire-wordpress-developers";
import HireWordPressVipDevelopers from "./wordpress/hire-wordpress-vip-developers";
import WordPressSeoService from "./wordpress/wordpress-seo-service";
import WordPressMaintenance from "./wordpress/wordpress-maintenance";
import WordPressVipMaintenance from "./wordpress/wordpress-vip-maintenance";
import AnswerEngineOptimizationServices from "./digital-marketing/answer-engine-optimization-services";
import MarketingAutomationServices from "./digital-marketing/marketing-automation-services";
import DigitalMarketingService from "./digital-marketing/digital-marketing-service";
import ProfessionalSeoService from "./digital-marketing/professional-seo-service";
import PpcService from "./digital-marketing/ppc-service";
import ConversionRateOptimization from "./digital-marketing/conversion-rate-optimization";
import EmailMarketingService from "./digital-marketing/email-marketing-service";
import HireSeoExperts from "./digital-marketing/hire-seo-experts";
import ShopifyDevelopment from "./shopify/shopify-development";
import ShopifyDevelopmentBlindsCurtainsStores from "./shopify/shopify-development-blinds-curtains-stores";
import ShopifyWebsiteDesign from "./shopify/shopify-website-design";
import ShopifyPlusDevelopment from "./shopify/shopify-plus-development";
import HireShopifyPlusDevelopers from "./shopify/hire-shopify-plus-developers";
import ShopifyPlusSeoServices from "./shopify/shopify-plus-seo-services";
import ShopifyPlusSupport from "./shopify/shopify-plus-support";
import HireShopifyDevelopers from "./shopify/hire-shopify-developers";
import HireShopifyDesigners from "./shopify/hire-shopify-designers";
import ShopifySeoService from "./shopify/shopify-seo-service";
import ShopifyMaintenance from "./shopify/shopify-maintenance";
import WoocommerceDevelopment from "./woocommerce/woocommerce-development";
import WooCommerceDevelopmentBlindsCurtainsStores from "./woocommerce/woocommerce-development-blinds-curtains-stores";
import HireWoocommerceDevelopers from "./woocommerce/hire-woocommerce-developers";
import WoocommerceSeoService from "./woocommerce/woocommerce-seo-service";
import WebflowDevelopment from "./webflow/webflow-development";
import WebflowMaintenance from "./webflow/webflow-maintenance";
import HireWebflowDevelopers from "./webflow/hire-webflow-developers";
import WhiteLabelWebDesignAndDevelopment from "./white-label/white-label-web-design-and-development";
import WhiteLabelMagentoDevelopment from "./white-label/white-label-magento-development";
import WhiteLabelShopifyDevelopment from "./white-label/white-label-shopify-development";
import WhiteLabelSeoServices from "./white-label/white-label-seo-services";
import WhiteLabelPpcServices from "./white-label/white-label-ppc-services";
import WhiteLabelWordPressMaintenance from "./white-label/white-label-wordpress-maintenance";
import JewelryWebsiteDesignDevelopment from "./industry/industry-jewelry-web-design";
import FurnitureWebsiteDesignDevelopment from "./industry/industry-furniture-web-design";
import BlindsWebsiteDesignDevelopment from "./industry/industry-blinds-curtains-web-design";
import IndustryBlindsSeo from "./industry/industry-blinds-seo";
import IndustryBlindsMigration from "./industry/industry-blinds-migration";
import IndustryShuttersWebDesign from "./industry/industry-shutters-web-design";
import IndustryWindowTreatmentWebDesign from "./industry/industry-window-treatment-web-design";
import AutomotiveWebsiteDesign from "./industry/industry-automotive-web-design";
import FashionWebsiteDesign from "./industry/industry-fashion-web-design";
import MyMarketingAgencyIsntDeliveringResults from "./resources/our-approach/my-marketing-agency-isnt-delivering-results";
import MyWebsiteIsntAppearingOnGoogle from "./resources/our-approach/my-website-isnt-appearing-on-google";
import MyWebsiteIsntFuelingBusinessGrowth from "./resources/our-approach/my-website-isnt-fueling-business-growth";
import WhyMyWebsiteIsntConverting from "./resources/our-approach/why-my-website-isnt-converting";
import WhyIsMyWebsiteTrafficGoingDown from "./resources/our-approach/why-is-my-website-traffic-going-down";
import WhyMyWebsiteIsntDrivingLeads from "./resources/our-approach/why-my-website-isnt-driving-leads";
import HowMuchDoesAWebsiteCost from "./resources/pricing-guides/website-cost";
import HowMuchDoesSeoCost from "./resources/pricing-guides/seo-cost";
import HowMuchDoesPpcCost from "./resources/pricing-guides/ppc-cost";
import HowMuchDoesEmailMarketingCost from "./resources/pricing-guides/email-marketing-cost";
import HowMuchDoesSocialMediaManagementCost from "./resources/pricing-guides/social-media-management-cost";
import HowMuchDoesWordPressSeoCost from "./resources/pricing-guides/wordpress-seo-cost";
import HowMuchDoesShopifySeoCost from "./resources/pricing-guides/shopify-seo-cost";
import HowMuchDoesAWordPressWebsiteCost from "./resources/pricing-guides/wordpress-website-cost";
import HowMuchDoesMagentoWebsiteDevelopmentCost from "./resources/pricing-guides/magento-website-development-cost";
import HowMuchDoesShopifyWebsiteCost from "./resources/pricing-guides/shopify-website-cost";
import HowMuchDoesEcommerceSeoCost from "./resources/pricing-guides/ecommerce-seo-cost";
import HowMuchDoesMagentoSeoCost from "./resources/pricing-guides/magento-seo-cost";
import HowMuchDoesABlindsWebsiteCost from "./resources/pricing-guides/blinds-website-cost";
import BestEcommercePlatformForBlinds from "./resources/platform-guides/best-ecommerce-platform-for-blinds";
import BlindsPriceCalculatorConfiguratorGuide from "./resources/platform-guides/blinds-price-calculator-configurator-guide";
import BlindsProductConfiguratorDevelopment from "./development/blinds-product-configurator-development";
import HowToSellMadeToMeasureCurtainsOnline from "./resources/platform-guides/how-to-sell-made-to-measure-curtains-online";
import BlindsMeasuringGuideUx from "./resources/platform-guides/blinds-measuring-guide-ux";
import BlindsWebsiteComplianceChecklist from "./resources/platform-guides/blinds-website-compliance-checklist";
import BlindsWebsiteSeoArchitectureGuide from "./resources/platform-guides/blinds-website-seo-architecture-guide";
import PpcPackages from "./packages/ppc-packages";
import PpcPackagesInAustralia from "./packages/ppc-packages-in-australia";
import SmmPackages from "./packages/smm-packages";
import WebsiteMaintenancePackages from "./packages/website-maintenance-packages";
import SeoPackages from "./packages/seo-packages";
import SeoPackagesInAustralia from "./packages/seo-packages-in-australia";
import CleaningCompanySeo from "./industry/industry-cleaning-seo";
import ManufacturingSeo from "./industry/industry-manufacturing-seo";
import MedicalSeo from "./industry/industry-medical-seo";
import FirearmsWebsiteDesign from "./industry/industry-gun-and-firearm-web-design";
import HvacWebsiteDesign from "./industry/industry-hvac-web-design";
import DentalSeo from "./industry/industry-dental-seo";
import HvacSeo from "./industry/industry-hvac-seo";
import HairSalonWebsiteDesign from "./industry/industry-hair-salon-web-design";
import FashionSeo from "./industry/industry-fashion-seo";
import PlumberSeo from "./industry/industry-plumber-seo";
import AutomotiveSeo from "./industry/industry-automotive-seo";
import FurnitureSeo from "./industry/industry-furniture-seo";
import JewelrySeo from "./industry/industry-jewelry-seo";
import CannabisSeo from "./industry/industry-cannabis-seo";
import LawFirmSeo from "./industry/industry-law-firm-seo";
import FuneralHomeSeo from "./industry/industry-funeral-home-seo";
import RestaurantSeo from "./industry/industry-restaurant-seo";
import ElectricianSeo from "./industry/industry-electrician-seo";
import PainterSeo from "./industry/industry-painter-seo";
import RealEstateSeo from "./industry/industry-real-estate-seo";
import ElectricianWebDesign from "./industry/industry-electrician-web-design";
import RealEstateWebDesign from "./industry/industry-real-estate-web-design";
import SportsWebDesign from "./industry/industry-sports-web-design";
import RoofingSeo from "./industry/industry-roofing-seo";
import RestaurantWebDesign from "./industry/industry-restaurant-web-design";
import SchoolWebDesign from "./industry/industry-school-web-design";
import TravelWebDesign from "./industry/industry-travel-web-design";
import CleaningWebDesign from "./industry/industry-cleaning-web-design";
import PlumberWebDesign from "./industry/industry-plumber-web-design";
import LawFirmWebDesign from "./industry/industry-law-firm-web-design";
import MedicalHealthcareWebDesign from "./industry/industry-medical-healthcare-web-design";
import FitnessSeo from "./industry/industry-fitness-seo";
import FoodBeverageWebDesign from "./industry/industry-food-beverage-web-design";
import NycSeoCompany from "./location/location-nyc-seo";
import DallasSeoConsultant from "./location/location-dallas-seo";
import ChicagoSeoCompany from "./location/location-chicago-seo";
import PittsburghSeoCompany from "./location/location-pittsburgh-seo";
import DenverSeoAgency from "./location/location-denver-seo";
import SeattleSeoCompany from "./location/location-seattle-seo";
import BostonSeoServices from "./location/location-boston-seo";
import MiamiSeo from "./location/location-miami-seo";
import PerthSeo from "./location/location-perth-seo";
import LasVegasSeo from "./location/location-las-vegas-seo";
import AustinSeo from "./location/location-austin-seo";
import TheWoodlandsSeo from "./location/location-the-woodlands-seo";
import HoustonSeo from "./location/location-houston-seo";
import SanFranciscoSeo from "./location/location-san-francisco-seo";
import PhiladelphiaSeo from "./location/location-philadelphia-seo";
import SanDiegoSeo from "./location/location-san-diego-seo";
import SydneySeo from "./location/location-sydney-seo";
import MelbourneSeo from "./location/location-melbourne-seo";
import BrisbaneSeo from "./location/location-brisbane-seo";
import LosAngelesSeo from "./location/location-los-angeles-seo";
import AtlantaSeo from "./location/location-atlanta-seo";
import MobileApplication from "../company/mobile-application";
import DevelopmentPartnership from "../company/development-partnership";
import WhyWorkWithUs from "../company/why-work-with-us";
import AmazonSeoServices from "./digital-marketing/amazon-seo";
import DigitalMarketingAnalyticsReportingServices from "./digital-marketing/marketing-analytics-reporting";
import AmazonPpcManagementServices from "./digital-marketing/amazon-ppc";
import SocialMediaMarketingManagement from "./digital-marketing/social-media-marketing";
import SaasDigitalMarketingAgency from "./digital-marketing/saas-marketing";
import SocialMediaAdvertisingServices from "./digital-marketing/social-media-advertising";
import InternationalSeoServices from "./digital-marketing/international-seo";
import AiDigitalMarketingServices from "./ai/ai-digital-marketing";
import LaravelDevelopmentCompanyUk from "./wordpress/laravel-development-uk";
import WordPressDevelopmentCompanyUk from "./wordpress/wordpress-development-uk";
import WebsiteMaintenanceService from "./wordpress/website-maintenance";
import BigcommerceToShopifyMigrationServices from "./shopify/bigcommerce-to-shopify-migration";
import WoocommerceToShopifyMigrationServices from "./shopify/woocommerce-to-shopify-migration";
import TechnicalSeoServices from "./digital-marketing/technical-seo";
import OnPageSeoServices from "./digital-marketing/on-page-seo";
import PerformanceMarketingServices from "./digital-marketing/performance-marketing";
import HireNextJsDevelopers from "./development/hire-nextjs";
import HireNodeJsDevelopers from "./development/hire-nodejs";
import HireReactJsDevelopers from "./development/hire-reactjs";
import NodeJsDevelopmentServices from "./development/nodejs-development";
import ReactJsDevelopmentServices from "./development/reactjs-development";
import AngularJsDevelopment from "./development/angular-development";
import CodeigniterDevelopmentServices from "./development/codeigniter-development";
import CustomPhpDevelopmentServices from "./development/php-development";
import MovingCompanyWebsiteDesignServices from "./industry/industry-moving-company-web-design";
import AiConsulting from "./ai/ai-consulting";
import AiIntegration from "./ai/ai-integration";
import AiAgentDevelopment from "./ai/ai-agent-development";
import AiSoftwareDevelopment from "./ai/ai-software-development";
import ChatgptAdvertising from "./ai/chatgpt-advertising";
import AiSeo from "./ai/ai-seo-services";
import ShopifyDevelopmentUk from "./shopify/shopify-development-company-uk";
import PhotographyWebDesign from "./industry/industry-photography-web-design";
import JewelryWebPortal from "./industry/industry-jewelry-web-portal";
import WordPressMalwareRemoval from "./wordpress/wordpress-malware-removal";
import OffPageSeo from "./digital-marketing/off-page-seo-services";
import KlaviyoEmailMarketing from "./digital-marketing/klaviyo-email-marketing-agency";
import MagentoToShopifyMigration from "./shopify/magento-to-shopify-migration";
import LocalSeo from "./digital-marketing/local-seo-services";
// Add new service imports here ↑

/** @type {Record<string, ServiceData>} */
const MAP = {
  "white-label-wordpress-development": WhiteLabelWordPressDevelopment,
  "ai-in-ecommerce-solutions": AiInEcommerceSolutions,
  "ecommerce-website-design-services": EcommerceWebsiteDesignServices,
  "ecommerce-website-development-services": EcommerceWebsiteDevelopmentServices,
  "hire-ecommerce-designers-developers": HireEcommerceDevelopers,
  "ecommerce-seo-services": EcommerceSeoServices,
  "magento-development-services": MagentoDevelopment,
  "magento-2-development-services": Magento2Development,
  "magento-website-design": MagentoWebsiteDesign,
  "magento-2-upgrade-and-migration-services": HireMagento2Migration,
  "hire-magento-2-developers-programmers": HireMagento2Developers,
  "magento-seo-services": MagentoSeoService,
  "magento-maintenance-services": MagentoMaintenance,
  "wordpress-development-services": WordPressDevelopment,
  "wordpress-website-design-company": WordPressWebsiteDesign,
  "wordpress-vip": WordPressVipServices,
  "hire-wordpress-developers-designers": HireWordPressDevelopers,
  "hire-wordpress-vip-developers": HireWordPressVipDevelopers,
  "wordpress-seo-service": WordPressSeoService,
  "wordpress-maintenance-service": WordPressMaintenance,
  "wordpress-vip-support-and-maintenance": WordPressVipMaintenance,
  "answer-engine-optimization-aeo-services": AnswerEngineOptimizationServices,
  "marketing-automation-services": MarketingAutomationServices,
  "digital-marketing-service": DigitalMarketingService,
  "seo-search-engine-optimization": ProfessionalSeoService,
  "ppc-management-services": PpcService,
  "conversion-rate-optimization-services": ConversionRateOptimization,
  "email-marketing-company": EmailMarketingService,
  "hire-seo-experts": HireSeoExperts,
  "shopify-development-services": ShopifyDevelopment,
  "shopify-development-for-blinds-curtains-stores": ShopifyDevelopmentBlindsCurtainsStores,
  "shopify-website-design": ShopifyWebsiteDesign,
  "shopify-plus-development-agency": ShopifyPlusDevelopment,
  "hire-shopify-plus-developers": HireShopifyPlusDevelopers,
  "shopify-plus-seo-services": ShopifyPlusSeoServices,
  "shopify-plus-support-and-maintenance-services": ShopifyPlusSupport,
  "hire-shopify-developers-experts": HireShopifyDevelopers,
  "hire-shopify-website-designers": HireShopifyDesigners,
  "shopify-seo-service": ShopifySeoService,
  "shopify-maintenance-services": ShopifyMaintenance,
  "woocommerce-development-services": WoocommerceDevelopment,
  "woocommerce-development-for-blinds-curtains-stores": WooCommerceDevelopmentBlindsCurtainsStores,
  "magento-development-for-blinds-manufacturers": MagentoDevelopmentBlindsManufacturers,
  "b2b-ecommerce-for-blinds": B2bEcommerceBlinds,
  "hire-woocommerce-developers-experts": HireWoocommerceDevelopers,
  "woocommerce-seo-service": WoocommerceSeoService,
  "webflow-development-agency": WebflowDevelopment,
  "webflow-maintenance-services": WebflowMaintenance,
  "hire-webflow-developers": HireWebflowDevelopers,
  "white-label-web-design-and-development-services": WhiteLabelWebDesignAndDevelopment,
  "white-label-magento-development": WhiteLabelMagentoDevelopment,
  "white-label-shopify-development": WhiteLabelShopifyDevelopment,
  "white-label-seo-services": WhiteLabelSeoServices,
  "white-label-ppc-services": WhiteLabelPpcServices,
  "white-label-wordpress-maintenance-services": WhiteLabelWordPressMaintenance,
  "jewelry-website-design-development": JewelryWebsiteDesignDevelopment,
  "furniture-website-design-development": FurnitureWebsiteDesignDevelopment,
  "blinds-website-design-development": BlindsWebsiteDesignDevelopment,
  "blinds-seo-services": IndustryBlindsSeo,
  "blinds-curtains-website-migration-services": IndustryBlindsMigration,
  "shutters-website-design-development": IndustryShuttersWebDesign,
  "window-treatment-website-design": IndustryWindowTreatmentWebDesign,
  "automotive-website-design": AutomotiveWebsiteDesign,
  "fashion-website-design": FashionWebsiteDesign,
  "my-marketing-agency-isnt-delivering-results": MyMarketingAgencyIsntDeliveringResults,
  "my-website-isnt-appearing-on-google": MyWebsiteIsntAppearingOnGoogle,
  "my-website-isnt-fueling-business-growth": MyWebsiteIsntFuelingBusinessGrowth,
  "why-my-website-isnt-converting": WhyMyWebsiteIsntConverting,
  "why-is-my-website-traffic-going-down": WhyIsMyWebsiteTrafficGoingDown,
  "why-my-website-isnt-driving-leads": WhyMyWebsiteIsntDrivingLeads,
  "how-much-does-a-website-cost": HowMuchDoesAWebsiteCost,
  "how-much-does-seo-cost": HowMuchDoesSeoCost,
  "how-much-does-ppc-cost": HowMuchDoesPpcCost,
  "how-much-does-email-marketing-cost": HowMuchDoesEmailMarketingCost,
  "how-much-does-social-media-management-cost": HowMuchDoesSocialMediaManagementCost,
  "how-much-does-wordpress-seo-cost": HowMuchDoesWordPressSeoCost,
  "how-much-does-shopify-seo-cost": HowMuchDoesShopifySeoCost,
  "how-much-does-a-wordpress-website-cost": HowMuchDoesAWordPressWebsiteCost,
  "how-much-does-magento-website-development-cost": HowMuchDoesMagentoWebsiteDevelopmentCost,
  "how-much-does-shopify-website-cost": HowMuchDoesShopifyWebsiteCost,
  "how-much-does-ecommerce-seo-cost": HowMuchDoesEcommerceSeoCost,
  "how-much-does-magento-seo-cost": HowMuchDoesMagentoSeoCost,
  "how-much-does-a-blinds-website-cost": HowMuchDoesABlindsWebsiteCost,
  "best-ecommerce-platform-for-blinds": BestEcommercePlatformForBlinds,
  "blinds-price-calculator-configurator-guide": BlindsPriceCalculatorConfiguratorGuide,
  "blinds-product-configurator-price-calculator-development-services": BlindsProductConfiguratorDevelopment,
  "how-to-sell-made-to-measure-curtains-online": HowToSellMadeToMeasureCurtainsOnline,
  "blinds-measuring-guide-ux": BlindsMeasuringGuideUx,
  "blinds-website-compliance-checklist": BlindsWebsiteComplianceChecklist,
  "blinds-website-seo-architecture-guide": BlindsWebsiteSeoArchitectureGuide,
  "ppc-packages": PpcPackages,
  "ppc-packages-in-australia": PpcPackagesInAustralia,
  "smm-packages": SmmPackages,
  "website-maintenance-packages": WebsiteMaintenancePackages,
  "seo-packages": SeoPackages,
  "seo-packages-in-australia": SeoPackagesInAustralia,
  "seo-for-cleaning-company": CleaningCompanySeo,
  "manufacturing-seo-company": ManufacturingSeo,
  "medical-seo-services": MedicalSeo,
  "gun-and-firearm-website-design-development": FirearmsWebsiteDesign,
  "hvac-website-design": HvacWebsiteDesign,
  "dental-seo-services": DentalSeo,
  "hvac-seo-services": HvacSeo,
  "hair-salon-website-design": HairSalonWebsiteDesign,
  "fashion-seo-services": FashionSeo,
  "plumber-seo-services": PlumberSeo,
  "automotive-seo-company": AutomotiveSeo,
  "furniture-seo-company": FurnitureSeo,
  "jewelry-seo-services": JewelrySeo,
  "cannabis-marketing-seo-service": CannabisSeo,
  "law-firm-seo-services": LawFirmSeo,
  "funeral-home-seo": FuneralHomeSeo,
  "seo-for-restaurants": RestaurantSeo,
  "electrician-seo-services": ElectricianSeo,
  "painter-seo-services": PainterSeo,
  "real-estate-seo-services": RealEstateSeo,
  "electrician-web-design-services": ElectricianWebDesign,
  "real-estate-website-design-development": RealEstateWebDesign,
  "sports-website-design": SportsWebDesign,
  "roofing-seo-company": RoofingSeo,
  "restaurant-website-design-development": RestaurantWebDesign,
  "school-website-design": SchoolWebDesign,
  "travel-website-design-development": TravelWebDesign,
  "cleaning-company-web-design-company": CleaningWebDesign,
  "plumbers-web-design-services": PlumberWebDesign,
  "law-firm-website-design-development": LawFirmWebDesign,
  "medical-healthcare-website-design-development": MedicalHealthcareWebDesign,
  "fitness-seo-and-digital-marketing": FitnessSeo,
  "food-beverage-website-design": FoodBeverageWebDesign,
  "nyc-seo-company": NycSeoCompany,
  "dallas-seo-consultant": DallasSeoConsultant,
  "chicago-seo-company": ChicagoSeoCompany,
  "pittsburgh-seo-company": PittsburghSeoCompany,
  "denver-seo-agency": DenverSeoAgency,
  "seattle-seo-company": SeattleSeoCompany,
  "boston-seo-services": BostonSeoServices,
  "miami-seo-company": MiamiSeo,
  "seo-services-perth": PerthSeo,
  "las-vegas-seo-company": LasVegasSeo,
  "austin-seo-company": AustinSeo,
  "the-woodlands-seo-company": TheWoodlandsSeo,
  "houston-seo-company": HoustonSeo,
  "san-francisco-seo-company": SanFranciscoSeo,
  "philadelphia-seo-company": PhiladelphiaSeo,
  "san-diego-seo-company": SanDiegoSeo,
  "seo-services-sydney": SydneySeo,
  "seo-services-melbourne": MelbourneSeo,
  "seo-services-brisbane": BrisbaneSeo,
  "los-angeles-seo-company": LosAngelesSeo,
  "atlanta-seo-services-company": AtlantaSeo,
  "mobile-application": MobileApplication,
  "development-partnership": DevelopmentPartnership,
  "why-work-with-us": WhyWorkWithUs,
  "amazon-seo-services": AmazonSeoServices,
  "digital-marketing-analytics-reporting-services": DigitalMarketingAnalyticsReportingServices,
  "amazon-ppc-management-services": AmazonPpcManagementServices,
  "social-media-marketing-management": SocialMediaMarketingManagement,
  "saas-digital-marketing-agency": SaasDigitalMarketingAgency,
  "social-media-advertising-services": SocialMediaAdvertisingServices,
  "international-seo-services": InternationalSeoServices,
  "ai-digital-marketing-services": AiDigitalMarketingServices,
  "laravel-development-company-uk": LaravelDevelopmentCompanyUk,
  "wordpress-development-company-uk": WordPressDevelopmentCompanyUk,
  "website-maintenance-service": WebsiteMaintenanceService,
  "bigcommerce-to-shopify-migration-services": BigcommerceToShopifyMigrationServices,
  "woocommerce-to-shopify-migration-services": WoocommerceToShopifyMigrationServices,
  "technical-seo-services": TechnicalSeoServices,
  "on-page-seo-services": OnPageSeoServices,
  "performance-marketing-services": PerformanceMarketingServices,
  "hire-next-js-developers": HireNextJsDevelopers,
  "hire-nodejs-developers": HireNodeJsDevelopers,
  "hire-reactjs-developers": HireReactJsDevelopers,
  "nodejs-development-services": NodeJsDevelopmentServices,
  "reactjs-development-services": ReactJsDevelopmentServices,
  "angular-js-development": AngularJsDevelopment,
  "codeigniter-development-services": CodeigniterDevelopmentServices,
  "custom-php-development-services": CustomPhpDevelopmentServices,
  "moving-company-website-design-services": MovingCompanyWebsiteDesignServices,
  "ai-consulting-services": AiConsulting,
  "ai-integration-services": AiIntegration,
  "ai-agent-development-services": AiAgentDevelopment,
  "ai-software-development-services": AiSoftwareDevelopment,
  "chatgpt-advertising-services": ChatgptAdvertising,
  "ai-seo-services": AiSeo,
  "shopify-development-company-uk": ShopifyDevelopmentUk,
  "photography-website-design-services": PhotographyWebDesign,
  "custom-jewelry-web-portal-development": JewelryWebPortal,
  "wordpress-malware-removal-service": WordPressMalwareRemoval,
  "off-page-seo-services": OffPageSeo,
  "klaviyo-email-marketing-agency": KlaviyoEmailMarketing,
  "magento-to-shopify-migration-services": MagentoToShopifyMigration,
  "local-seo-services": LocalSeo,
  // Add new entries here ↑ (key = URL slug, must match the file's slug field)
};

export const SERVICES_SLUGS = Object.keys(MAP);

/**
 * @param {string} slug @returns {ServiceData | null}
 * resolveYearTokens replaces any `{{year}}` in the page's data with the current
 * year — so you can write "How Much Does SEO Cost in {{year}}?" in the data file
 * and it stays current automatically. No-op for pages that don't use the token.
 */
export function getServiceData(slug) {
  const data = MAP[slug];
  return data ? resolveYearTokens(data) : null;
}
