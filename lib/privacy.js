export const privacyPolicies = {
  still: {
    updated: 'December 22, 2026',
    platform: 'iOS',
    overview: 'Still compares photos and analyzes your photo and video library on your iPhone. We do not operate a server that receives your library, image features, photo locations or search results. Still has no account, advertising, tracking or third-party analytics SDK.',
    sections: [
      {
        title: 'Photo access and analysis',
        body: [
          'You decide whether Still can access your whole library or selected photos and videos. Still needs read access to display media, compare images and calculate library statistics, and write access to request deletion of items you confirm. You can change or revoke access in iOS Settings under Privacy & Security → Photos.',
          'Smart Cleanup compares visual features, capture times, resolution and sharpness on your device. To verify potential duplicates it reads available local resources, including Live Photo motion, and computes file fingerprints. You can pause and resume a scan. Still never deletes a suggestion automatically. When you view photo information, it reads available details such as filenames, camera settings, file sizes and embedded location coordinates. It does not request your current location.'
        ]
      },
      {
        title: 'What stays on your device',
        body: [
          'To speed up searches, Clean Up and Stats, Still caches media identifiers, versions, dimensions, dates, categories, favorite status, video duration, HDR status, image features, sharpness scores, file fingerprints, measured sizes and retry information. It uses local Photos change tokens to refresh these records. It holds previews in memory. It removes outdated cache entries as it refreshes the library, and iOS may clear the caches.',
          'Still stores preferences and daily snapshots of accessible photo and video counts, permission scope, completed storage readings and cleanup totals. These summaries contain no images or individual media identifiers. They remain after access changes. In About Still, use Clear statistics history to reset daily totals or Search cache to clear cached records separately. Current counts can be recorded again. Deleting the app removes its local data, but does not undo changes to your photo library.'
        ]
      },
      {
        title: 'iCloud Photos and maps',
        body: [
          'Stats reads available local resources in chunks to measure file sizes and checks video tracks for HDR on request. Smart Cleanup and storage measurement use local resources. If you allow downloads, a search or size check before deletion can retrieve media through iCloud Photos. To view unavailable media, you can request a photo or video download or allow downloads in search options. Apple provides iCloud Photos and may sync deletions to other devices. Displaying a map may send a request for the area around a photo’s saved coordinates to Apple Maps. These services can use mobile data and are governed by Apple’s privacy policy.'
        ]
      },
      {
        title: 'Support and beta testing',
        body: [
          'If you email us, we receive your email address, message and any attachments you send. We use them to handle your request and keep them only as needed for that purpose or as required by law. Contact us to request access, correction or deletion of your correspondence. Please avoid sending personal photos.',
          'If you use TestFlight, Apple may share crash reports, testing information and feedback with us. We use these to investigate problems and improve Still. Check screenshots and comments before sending feedback.'
        ]
      },
      {
        title: 'Policy updates',
        body: ['We will post changes here and update the date above. For privacy questions, contact fzero17@qq.com.']
      }
    ]
  },
  snapmulti: {
    updated: 'May 27, 2026',
    platform: 'iOS',
    supportEmail: 'fzero17@qq.com',
    overview: 'SnapMulti is a camera utility for front/back capture and multi-ratio photo export. The app is designed to process camera preview frames and generated photos on your device. We do not operate a user account system and do not upload your photos or live camera preview to developer servers.',
    sections: [
      {
        title: 'Data We Collect',
        body: [
          'SnapMulti does not collect personal identifiers, account information, advertising identifiers, contact lists, or analytics data for tracking.',
          'Photos, camera preview frames, crop positions, selected aspect ratios, and generated exports are processed on device for the purpose of capture, preview, save, and share workflows.',
          'The app does not send your camera preview or captured photos to developer-controlled servers.'
        ]
      },
      {
        title: 'Camera and Photo Permissions',
        body: [
          'Camera access is required to show the viewfinder and capture photos.',
          'Photo library add-only access is requested only when you choose to save selected images to your device photo library.',
          'The app can be used without creating an account. If you deny optional photo library permission, camera capture can still work, but saving to the library may be unavailable.'
        ]
      },
      {
        title: 'Purchases',
        body: [
          'SnapMulti Pro Lifetime is provided through Apple in-app purchase.',
          'Purchase entitlement status and restoration are managed through RevenueCat, while payment processing is handled by Apple and your App Store account.',
          'RevenueCat may process purchase identifiers and entitlement status so SnapMulti can unlock Pro features. We do not receive or store your payment card information.'
        ]
      },
      {
        title: 'Local Storage',
        body: [
          'The app may store local settings such as trial state, selected camera options, crop positions, and preferences on your device.',
          'Deleting the app removes local app data from the device, subject to normal iOS backup and restore behavior.'
        ]
      },
      {
        title: 'Sharing',
        body: [
          'Photos are shared only when you choose to use the iOS share sheet or save them to the photo library.',
          'When you share through another app or service, that destination is governed by its own privacy policy.'
        ]
      },
      {
        title: 'Diagnostics',
        body: [
          'If you opt in to share diagnostics with developers through Apple settings, Apple may provide crash logs or diagnostic information. These reports are used to improve stability and do not include your camera photos.',
          'You can manage this option in iOS Settings under Privacy & Security, Analytics & Improvements.'
        ]
      },
      {
        title: 'Children',
        body: [
          'SnapMulti is a general-purpose camera utility and is not directed at children under 13.',
          'We do not knowingly collect personal data from children.'
        ]
      },
      {
        title: 'Contact',
        body: [
          'For privacy questions or support, contact fzero17@qq.com.',
          'Please avoid sending private photos unless they are necessary to diagnose a support issue.'
        ]
      }
    ]
  },
  openfolder: {
    updated: 'November 25, 2025',
    platform: 'macOS',
    overview: `OpenFolder is a macOS menu bar utility designed to help you open your most-used files, folders, and apps in two taps. The app works entirely on your device and does not send personal data to external servers controlled by the developer. Purchases are fulfilled through Apple's App Store infrastructure.`,
    sections: [
      {
        title: 'Data We Collect',
        body: [
          'OpenFolder does not collect analytics, personal identifiers, or usage metrics for tracking purposes. All app actions occur locally on your Mac.',
          'The app does not require you to create an account and never transmits content you add to your favorites list.',
          'For subscription management, RevenueCat SDK generates an anonymous user ID that is stored locally and used to sync your subscription status across devices. This ID cannot be linked to your identity.',
          'No personally identifiable information (PII) such as name, email, IP address, or Apple ID is collected or stored by OpenFolder or RevenueCat.',
          'The only local data stored is your favorites list (file paths, folder paths, app bundle identifiers) and app preferences, all kept within the app sandbox.'
        ]
      },
      {
        title: 'How Data is Collected & Stored',
        body: [
          'When you add an item to OpenFolder, the app requests a security-scoped bookmark from macOS. This is a system-level permission that allows persistent access to files outside the sandbox.',
          'These bookmarks are stored in encrypted format using macOS UserDefaults or Core Data within the app\'s container: ~/Library/Containers/com.yourcompany.openfolder/',
          'All data storage is local-only. No data is sent to external servers, cloud services, or third-party providers (except RevenueCat for subscription management).'
        ]
      },
      {
        title: 'File & Folder Access Permissions',
        body: [
          'When you add files, folders, or apps to OpenFolder, the application asks macOS for a security-scoped bookmark so it can reopen those items later.',
          'These bookmarks are stored securely within the app\'s sandbox. They are only used to launch the items you explicitly added and are never shared with the developer or third parties.',
          'OpenFolder never accesses the contents of your files. It only stores references (paths) to open them with the default app when you click them.',
          'You can revoke access at any time by removing items from your favorites list or uninstalling the app.'
        ]
      },
      {
        title: 'Third-Party Services & SDKs',
        body: [
          'OpenFolder uses RevenueCat SDK to manage in-app purchases and subscriptions. RevenueCat acts as a wrapper around Apple\'s StoreKit and helps manage subscription status across devices.',
          'RevenueCat collects the following data: anonymous app user ID (generated by RevenueCat), subscription status, purchase events, and device/OS information. No personally identifiable information is collected.',
          'RevenueCat\'s data collection is limited to subscription management and does not include analytics, advertising, or tracking. For details, see RevenueCat\'s Privacy Policy at https://www.revenuecat.com/privacy',
          'The app uses Apple\'s native StoreKit framework for payment processing. All payment information is processed by Apple, not by OpenFolder or RevenueCat.',
          'OpenFolder does NOT use the following services: Google Analytics, Firebase, Facebook SDK, Mixpanel, Amplitude, Sentry, iCloud sync, or any advertising networks.'
        ]
      },
      {
        title: 'Network Activity',
        body: [
          'RevenueCat SDK communicates with RevenueCat servers to sync subscription status and verify purchases. This includes the anonymous user ID, subscription events, and device information.',
          'StoreKit communicates with Apple servers to process payments and verify purchase receipts. This is handled entirely by Apple and does not expose personal data to the developer.',
          'The app does not run background analytics, tracking, or advertising network requests.',
          'No telemetry, crash reporting, or usage tracking is transmitted over the network unless you explicitly opt in via macOS System Settings (see "Crash Logs & Diagnostics" below).'
        ]
      },
      {
        title: 'Crash Logs & Diagnostics',
        body: [
          'If you opt in to share analytics with developers in macOS System Settings, Apple may provide anonymized crash logs. These logs do not contain personal data and are used strictly to improve stability.',
          'You can disable this sharing at any time by navigating to System Settings → Privacy & Security → Analytics & Improvements.',
          'Crash logs may include device model, macOS version, and stack traces but never include file paths, favorites data, or personal identifiers.',
          'These logs are provided by Apple and are subject to Apple\'s privacy practices, not directly collected by OpenFolder.'
        ]
      },
      {
        title: 'Data Retention & Deletion',
        body: [
          'Local data (favorites, preferences, security-scoped bookmarks) is retained indefinitely until you delete items manually or uninstall the app.',
          'Uninstalling OpenFolder permanently deletes all local data from your Mac. This includes favorites, preferences, and cached data.',
          'RevenueCat retains the anonymous user ID and subscription history on their servers for subscription management purposes. This data is retained according to RevenueCat\'s data retention policy (typically for the duration of your subscription plus a reasonable period for support).',
          'You can request deletion of your RevenueCat data by contacting support at fzero17@qq.com. We will submit a deletion request to RevenueCat on your behalf.',
          'Support emails and correspondence are retained for 90 days after resolution, then permanently deleted unless legal obligations require longer retention.',
          'No data is retained on external servers operated by the developer. Subscription data is managed by RevenueCat as described above.'
        ]
      },
      {
        title: 'Subscription & Purchase Data',
        body: [
          'OpenFolder does not store your payment information. All transactions are processed by Apple through StoreKit.',
          'RevenueCat stores an anonymous user ID and subscription status on its servers to enable cross-device subscription syncing. This data cannot identify you personally.',
          'Your purchase history is managed by Apple and visible in your App Store account. OpenFolder and RevenueCat only check whether you have an active subscription.',
          'If you cancel or uninstall, the anonymous RevenueCat ID and subscription status remain on RevenueCat servers according to their retention policy. Apple retains purchase records according to their policies.',
          'You can request deletion of your RevenueCat data by contacting support at fzero17@qq.com.'
        ]
      },
      {
        title: 'Your Rights & Choices',
        body: [
          'Access: All data is stored locally and accessible to you at any time through the app interface.',
          'Deletion: You can delete individual items from your favorites list or uninstall the app to remove all data.',
          'Portability: Your favorites list can be exported (if the app supports it) or manually recreated since it\'s just a list of file paths.',
          'Opt-out: You can disable analytics sharing and crash reporting at any time through macOS System Settings.',
          'If you are in the EU, you have additional rights under GDPR. Since no personal data is collected or transmitted, most GDPR provisions do not apply, but you can contact support with any concerns.'
        ]
      },
      {
        title: 'Support & Contact',
        body: [
          'If you contact support via email, any information you provide (such as logs or screenshots) is used solely to address your request and is deleted once assistance is complete unless further retention is required by law.',
          'Reach out at fzero17@qq.com for privacy questions or support needs.',
          'When contacting support, only provide information necessary to resolve your issue. Never send passwords, credit card numbers, or other sensitive data.',
          'Support emails are stored securely and accessed only by authorized personnel.'
        ]
      },
      {
        title: 'Children\'s Privacy',
        body: [
          'OpenFolder is not directed at children under 13 (or applicable age in your jurisdiction).',
          'We do not knowingly collect data from children. If you believe a child has used OpenFolder and data was inadvertently collected, contact us immediately.',
          'Parents can review and delete any data by accessing the app on their child\'s device.'
        ]
      },
      {
        title: 'Changes to Privacy Policy',
        body: [
          'We may update this Privacy Policy to reflect changes in the app, legal requirements, or best practices.',
          'Material changes will be communicated via the app, website, or email if you\'ve provided contact information.',
          'Continued use of OpenFolder after changes take effect constitutes acceptance of the revised policy.',
          'The most current version will always be available at our website and within the app.'
        ]
      },
      {
        title: 'Legal Compliance',
        body: [
          'OpenFolder complies with applicable data protection laws including GDPR (EU), CCPA (California), and other regional privacy regulations.',
          'We may disclose information if required by law, court order, or government request.',
          'In the event of a merger, acquisition, or sale of assets, user data (if any) would be transferred subject to this Privacy Policy.',
          'For legal inquiries, contact fzero17@qq.com with "Legal" in the subject line.'
        ]
      }
    ]
  },
  metmark: {
    updated: 'May 16, 2026',
    platform: 'iOS',
    supportEmail: 'wshutalk@gmail.com',
    overview: 'MetMark is designed as a private personal record of the people you meet, places you visit, notes, photos, and related memories. Your records are used to power your timeline, map, people views, search results, and memory collections.',
    sections: [
      {
        title: 'Data You Add',
        body: [
          'MetMark may store names, relationship notes, meeting dates, locations, photos, stickers, and other content you choose to enter.',
          'This data is used only to show your personal records inside the app, including timeline, map, relationship views, search, and memory collections.',
          'MetMark does not operate a public social feed and does not publish your records for other users.'
        ]
      },
      {
        title: 'Permissions',
        body: [
          'Contacts access is requested only if you choose to import people you want to remember.',
          'Location access is requested only when you tag meeting locations, search nearby places, or select a place on the map.',
          'Photos and Camera access are requested only when you attach photos to your moments.'
        ]
      },
      {
        title: 'Storage and Sync',
        body: [
          'MetMark stores your content on your device by default.',
          'If you enable iCloud sync, your data may sync through your private iCloud account using Apple CloudKit infrastructure.',
          'You can decline optional permissions and continue using the core recording features, though related convenience features may be unavailable.'
        ]
      },
      {
        title: 'Purchases',
        body: [
          'MetMark uses RevenueCat to manage App Store purchase status, restore purchases, and unlock Pro features.',
          'RevenueCat may process purchase identifiers and entitlement status. Payment information is processed by Apple through the App Store, not by MetMark.',
          'MetMark Pro Lifetime is a non-consumable one-time purchase.'
        ]
      },
      {
        title: 'Sharing',
        body: [
          'Your records are not posted publicly by MetMark.',
          'Content is shared only when you choose to use system sharing features.',
          'When contacting support, please avoid sending private relationship notes, contact details, or photos unless they are necessary to diagnose your issue.'
        ]
      },
      {
        title: 'Contact',
        body: [
          'For privacy questions or support, contact wshutalk@gmail.com.'
        ]
      }
    ]
  },
  'aa-assistant': {
    updated: 'November 26, 2025',
    platform: 'iOS',
    overview: 'AA Assistant is a bill splitting tool designed for travel, parties, and daily life. The app operates entirely offline and stores all data locally on your device. We do not collect, store, or transmit any personal information.',
    sections: [
      {
        title: 'Data Collection',
        body: [
          'We do not collect any personal data. All information you enter into the app (such as expense records, member names, and settlement details) is stored only on your device.',
          'We do not use any third-party analytics or tracking tools.',
          'We do not have access to your data.'
        ]
      },
      {
        title: 'Data Storage',
        body: [
          'All data is stored locally in the app\'s sandbox on your iPhone or iPad.',
          'If you delete the app, all data will be permanently removed from your device (unless you have backed up your device to iCloud or a computer).'
        ]
      },
      {
        title: 'Permissions',
        body: [
          'The app may request permission to access your photo library if you choose to save settlement images.',
          'This permission is used solely for saving images to your device and not for accessing or uploading your photos.'
        ]
      },
      {
        title: 'Contact Us',
        body: [
          'If you have any questions about this Privacy Policy, please contact us at fzero17@qq.com.'
        ]
      }
    ]
  }
};
