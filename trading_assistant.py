import pandas as pd
import yfinance as yf
import datetime

def calculate_rsi(series, window=14):
    delta = series.diff()
    gain = (delta.where(delta > 0, 0)).rolling(window=window).mean()
    loss = (-delta.where(delta < 0, 0)).rolling(window=window).mean()
    rs = gain / loss
    return 100 - (100 / (1 + rs))

# Set the start and end dates for data fetching
start = datetime.datetime(2023, 1, 1)
end = datetime.datetime.now()

# Fetch EUR/USD data from Yahoo Finance
try:
    df = yf.download('EURUSD=X', start=start, end=end)

    # Calculate RSI
    df['RSI'] = calculate_rsi(df['Close'])

    # Get the last RSI value
    last_rsi = df['RSI'].iloc[-1]

    print(f"The current RSI for EUR/USD is: {last_rsi:.2f}")

    # Implement the trading logic
    if last_rsi > 70:
        print("Signal: SELL")
    elif last_rsi < 30:
        print("Signal: BUY")
    else:
        print("Signal: HOLD")
except Exception as e:
    print(f"An error occurred: {e}")
