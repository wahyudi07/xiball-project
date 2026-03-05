// ============================================
// XI BALL - Web3 Integration Script
// ============================================

console.log('⚽ XI Ball Platform Loading...');

// ============================================
// GLOBAL VARIABLES
// ============================================
let userAccount = null;
let userTokens = 0;
let isWalletConnected = false;

// ============================================
// FUNCTION: Check if MetaMask is Installed
// ============================================
function isMetaMaskInstalled() {
    return typeof window.ethereum !== 'undefined';
}

// ============================================
// FUNCTION: Connect Wallet (REAL!)
// ============================================
async function connectWallet() {
    console.log('🔄 Attempting to connect wallet...');
    
    // CHECK: MetaMask installed?
    if (!isMetaMaskInstalled()) {
        alert('🦊 MetaMask belum diinstall!\n\nSilakan install MetaMask extension terlebih dahulu.\n\nKunjungi: https://metamask.io');
        window.open('https://metamask.io/download/', '_blank');
        return;
    }
    
    try {
        // REQUEST: Minta akses ke wallet user
        const accounts = await ethereum.request({ 
            method: 'eth_requestAccounts' 
        });
        
        // SUCCESS: Wallet connected!
        userAccount = accounts[0];
        isWalletConnected = true;
        
        console.log('✅ Wallet Connected!');
        console.log('📍 Address:', userAccount);
        
        // UPDATE UI
        updateWalletUI();
        
        // SHOW SUCCESS MESSAGE
        showNotification('success', 'Wallet Connected Successfully! 🎉');
        
        // BONUS: Kasih welcome tokens!
        earnTokens(100, 'Welcome Bonus');
        
    } catch (error) {
        console.error('❌ Error connecting wallet:', error);
        
        if (error.code === 4001) {
            // User rejected connection
            showNotification('error', 'Connection rejected. Please try again!');
        } else {
            showNotification('error', 'Failed to connect wallet. Please try again!');
        }
    }
}

// ============================================
// FUNCTION: Disconnect Wallet
// ============================================
function disconnectWallet() {
    userAccount = null;
    isWalletConnected = false;
    
    console.log('👋 Wallet Disconnected');
    
    // UPDATE UI
    updateWalletUI();
    
    showNotification('info', 'Wallet disconnected!');
}

// ============================================
// FUNCTION: Update UI after Wallet Connect/Disconnect
// ============================================
function updateWalletUI() {
    const connectBtn = document.querySelector('.connect-btn');
    
    if (isWalletConnected && userAccount) {
        // WALLET CONNECTED: Update button
        const shortAddress = userAccount.substring(0, 6) + '...' + userAccount.substring(38);
        connectBtn.textContent = shortAddress;
        connectBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        
        // Change click action to disconnect
        connectBtn.onclick = disconnectWallet;
        
    } else {
        // WALLET NOT CONNECTED: Reset button
        connectBtn.textContent = 'Connect Wallet';
        connectBtn.style.background = 'linear-gradient(135deg, #0f2027 0%, #2c5364 100%)';
        
        // Change click action to connect
        connectBtn.onclick = connectWallet;
    }
}

// ============================================
// FUNCTION: Earn Tokens
// ============================================
function earnTokens(amount, reason = 'Activity') {
    userTokens += amount;
    
    console.log(`💰 +${amount} XBT - ${reason}`);
    console.log(`📊 Total Tokens: ${userTokens} XBT`);
    
    showNotification('success', `+${amount} XBT Earned! 🎉\nReason: ${reason}`);
}

// ============================================
// FUNCTION: Show Notification
// ============================================
function showNotification(type, message) {
    // TYPE: 'success', 'error', 'info'
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };
    
    const icon = icons[type] || 'ℹ️';
    alert(`${icon} ${message}`);
}

// ============================================
// FUNCTION: Check Wallet Connection on Page Load
// ============================================
async function checkWalletConnection() {
    if (!isMetaMaskInstalled()) {
        console.log('⚠️ MetaMask not installed');
        return;
    }
    
    try {
        // Check if already connected
        const accounts = await ethereum.request({ 
            method: 'eth_accounts' 
        });
        
        if (accounts.length > 0) {
            // User already connected before
            userAccount = accounts[0];
            isWalletConnected = true;
            
            console.log('🔗 Wallet already connected:', userAccount);
            
            // UPDATE UI
            updateWalletUI();
        }
    } catch (error) {
        console.error('Error checking wallet:', error);
    }
}

// ============================================
// FUNCTION: Handle Account Change
// ============================================
if (isMetaMaskInstalled()) {
    ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
            // User disconnected wallet from MetaMask
            disconnectWallet();
        } else {
            // User switched account
            userAccount = accounts[0];
            console.log('🔄 Account changed:', userAccount);
            updateWalletUI();
            showNotification('info', 'Account switched!');
        }
    });
    
    // HANDLE CHAIN/NETWORK CHANGE
    ethereum.on('chainChanged', () => {
        // Reload page when network changes
        window.location.reload();
    });
}

// ============================================
// INITIALIZE: When Page Loads
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 XI Ball Platform Loaded!');
    console.log('🔗 Checking wallet connection...');
    
    // Check if wallet already connected
    checkWalletConnection();
    
    // Set initial button action
    const connectBtn = document.querySelector('.connect-btn');
    if (connectBtn) {
        connectBtn.onclick = connectWallet;
    }
    
    console.log('✅ XI Ball Ready!');
});

// ============================================
// TESTING: Simulate Reading Article (Demo)
// ============================================
// Uncomment ini untuk test earn tokens:
// setTimeout(() => {
//     if (isWalletConnected) {
//         earnTokens(5, 'Read Article');
//     }
// }, 5000); // Earn tokens after 5 seconds